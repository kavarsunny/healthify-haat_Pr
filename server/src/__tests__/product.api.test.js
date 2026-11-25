/**
 * Integration Tests — Product API
 * Tests: list products, get by productId, create (superuser), access control
 */
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../../index.js';
import User from '../../models/User.model.js';
import Farmer from '../../models/Farmer.model.js';
import Product from '../../models/Product.model.js';

process.env.OTP_MOCK = 'true';
process.env.JWT_SECRET = 'test_secret';
process.env.MONGO_URI = 'mongodb://localhost:27017/healthify-haat-test';

let superuserToken;
let customerToken;
let testFarmer;
let testProduct;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Create superuser
  const admin = new User({
    name: 'Admin',
    phone: '9900001000',
    email: 'admintest@hh.com',
    password: 'Admin@123',
    role: 'superuser',
    isVerified: true
  });
  await admin.save();
  const adminLogin = await request(app)
    .post('/api/auth/login')
    .send({ email: 'admintest@hh.com', password: 'Admin@123' });
  superuserToken = adminLogin.body.token;

  // Create customer
  const customer = new User({
    name: 'Customer',
    phone: '9900001001',
    email: 'customertest@hh.com',
    password: 'Cust@123',
    role: 'customer',
    isVerified: true
  });
  await customer.save();
  const custLogin = await request(app)
    .post('/api/auth/login')
    .send({ email: 'customertest@hh.com', password: 'Cust@123' });
  customerToken = custLogin.body.token;

  // Create test farmer
  testFarmer = new Farmer({
    name: 'Test Farmer',
    phone: '9800000001',
    village: 'TestVillage',
    district: 'TestDistrict',
    state: 'Gujarat',
    farmingType: 'organic'
  });
  await testFarmer.save();
});

afterAll(async () => {
  await User.deleteMany({ phone: /^990000100/ });
  await Farmer.deleteMany({ phone: '9800000001' });
  if (testProduct) await Product.deleteMany({ farmer: testFarmer._id });
  await mongoose.disconnect();
});

describe('GET /api/products', () => {
  test('returns product list without auth (public)', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test('supports category filter', async () => {
    const res = await request(app).get('/api/products?category=grains');
    expect(res.status).toBe(200);
  });
});

describe('POST /api/products (superuser only)', () => {
  test('returns 403 for customer', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${customerToken}`)
      .send({ name: 'Test Product', farmerId: testFarmer.farmerId });
    expect(res.status).toBe(403);
  });

  test('creates product as superuser', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${superuserToken}`)
      .send({
        name: 'Test Organic Rice',
        description: 'Premium organic basmati rice from test farm.',
        category: 'grains',
        price: { mrp: 200, selling: 160, unit: 'kg' },
        stock: { quantity: 50, unit: 'kg' },
        farmerId: testFarmer.farmerId,
        isOrganic: true
      });
    expect(res.status).toBe(201);
    expect(res.body.data.productId).toBeDefined();
    expect(res.body.data.productId).toMatch(/^PRD-/);
    testProduct = res.body.data;
  });
});

describe('GET /api/products/:productId', () => {
  test('returns product with farmer details', async () => {
    const res = await request(app).get(`/api/products/${testProduct.productId}`);
    expect(res.status).toBe(200);
    expect(res.body.data.farmer).toBeDefined();
    expect(res.body.data.farmer.farmerId).toBeDefined();
  });

  test('returns 404 for non-existent productId', async () => {
    const res = await request(app).get('/api/products/PRD-ZZZZZZZZ');
    expect(res.status).toBe(404);
  });
});

describe('PATCH /api/products/:productId (superuser only)', () => {
  test('updates product stock as superuser', async () => {
    const res = await request(app)
      .patch(`/api/products/${testProduct.productId}`)
      .set('Authorization', `Bearer ${superuserToken}`)
      .send({ 'stock.quantity': 100 });
    expect(res.status).toBe(200);
  });
});

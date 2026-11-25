import Order from '../models/Order.model.js';

// GET /api/orders  — customer sees own orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'productId name images')
      .sort({ createdAt: -1 });
    return res.json({ success: true, data: orders });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/orders/track/:orderId — public tracking by order ID
export const trackOrder = async (req, res) => {
  try {
    const rawId = req.params.orderId?.trim();
    if (!rawId) {
      return res.status(400).json({ success: false, message: 'Order ID is required.' });
    }

    const order = await Order.findOne({
      orderId: { $regex: new RegExp(`^${rawId}$`, 'i') }
    }).populate('items.product', 'productId name images price');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found with this ID.' });
    }

    return res.json({
      success: true,
      data: {
        orderId: order.orderId,
        status: order.status,
        orderType: order.orderType,
        totalAmount: order.totalAmount,
        items: order.items,
        deliveryAddress: {
          city: order.deliveryAddress?.city,
          state: order.deliveryAddress?.state,
          pincode: order.deliveryAddress?.pincode,
          street: order.deliveryAddress?.street ? '***' + order.deliveryAddress.street.slice(-8) : ''
        },
        notes: order.notes,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/orders/:orderId — customer sees own order
export const getOrderById = async (req, res) => {
  try {
    const rawId = req.params.orderId?.trim();
    const order = await Order.findOne({
      orderId: { $regex: new RegExp(`^${rawId}$`, 'i') },
      user: req.user._id
    }).populate('items.product', 'productId name images price');

    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
    return res.json({ success: true, data: order });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/admin/orders  — superuser only
export const getAllOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};
    const orders = await Order.find(query)
      .populate('user', 'userId name phone email')
      .populate('items.product', 'productId name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    const total = await Order.countDocuments(query);
    return res.json({ success: true, data: orders, total });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

// PATCH /api/admin/orders/:orderId/status  — superuser only
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { $set: { status } },
      { new: true }
    );
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
    return res.json({ success: true, message: 'Order status updated.', data: order });
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
};

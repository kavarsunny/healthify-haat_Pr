export const GUJARAT_CITIES = [
  'Ahmedabad', 'Amreli', 'Anand', 'Bharuch', 'Bhavnagar', 'Bhuj',
  'Gandhidham', 'Gandhinagar', 'Godhra', 'Jamnagar', 'Junagadh',
  'Morbi', 'Nadiad', 'Navsari', 'Palanpur', 'Patan', 'Porbandar',
  'Rajkot', 'Surat', 'Surendranagar', 'Vadodara', 'Valsad', 'Vapi', 'Other'
];

export const buildConnectWhatsAppUrl = ({ name, phone, email, city, type, inquiry }) => {
  const message = `*New Inquiry from Healthify Haat*
*Name:* ${name}
*Phone:* ${phone}
*Email:* ${email}
*City:* ${city}
*I am a:* ${type}
*Message:* ${inquiry}`;

  return `https://wa.me/919016011150?text=${encodeURIComponent(message)}`;
};

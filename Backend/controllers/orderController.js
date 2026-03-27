const Order = require('../models/Order');
const Service = require('../models/Service');
const Request = require('../models/Request');

function buildRequestTitleFromServices(services) {
  const names = (services || []).map((s) => s.name).filter(Boolean);
  if (names.length === 0) return 'ERP customization request';
  if (names.length === 1) return names[0];
  return `${names[0]} + ${names.length - 1} more`;
}

async function createOrder(req, res) {
  try {
    const { services } = req.body;

    if (!Array.isArray(services) || services.length === 0) {
      return res.status(400).json({ message: 'services is required and must be a non-empty array' });
    }

    const dbServices = await Service.find({ _id: { $in: services } });
    if (dbServices.length === 0) {
      return res.status(400).json({ message: 'No valid services selected' });
    }

    const selectedServices = dbServices.map((service) => ({
      serviceId: service._id,
      name: service.name,
      price: service.price,
    }));

    const totalPrice = selectedServices.reduce((sum, item) => sum + item.price, 0);
    const createdAt = new Date();
    const deliveryDeadline = new Date(createdAt.getTime() + 24 * 60 * 60 * 1000);

    const order = await Order.create({
      userId: req.user._id,
      services: selectedServices,
      totalPrice,
      status: 'pending',
      createdAt,
      deliveryDeadline,
    });

    const title = buildRequestTitleFromServices(selectedServices);
    const description = [
      `Services: ${selectedServices.map((s) => `${s.name} (₹${s.price})`).join('; ')}`,
      `Order total: ₹${totalPrice}`,
    ].join('. ');

    await Request.create({
      title,
      description,
      clientName: req.user.name || 'Client',
      clientEmail: req.user.email || '',
      servicesLabel: selectedServices.map((s) => s.name).join(', '),
      total: totalPrice,
      status: 'pending',
      orderId: order._id,
      user: req.user.name || req.user.email || String(req.user._id),
    });

    return res.status(201).json({
      message: 'Order created successfully',
      order,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create order', error: error.message });
  }
}

async function getUserOrders(req, res) {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
}

async function getAllOrders(req, res) {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const orders = await Order.find().populate('userId', 'name email role').sort({ createdAt: -1 });
    return res.json({ orders });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch all orders', error: error.message });
  }
}

module.exports = { createOrder, getUserOrders, getAllOrders };


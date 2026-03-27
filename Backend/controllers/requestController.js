const Request = require('../models/Request');
const Order = require('../models/Order');

function normalizeItem(item) {
  return {
    name: String(item?.name || '').trim(),
    price: Number(item?.price) || 0,
  };
}

async function createRequest(req, res) {
  try {
    const { items, total } = req.body || {};

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'items must be a non-empty array' });
    }

    const normalizedItems = items.map(normalizeItem).filter((i) => i.name && i.price >= 0);
    if (normalizedItems.length === 0) {
      return res.status(400).json({ message: 'items must contain valid name and price' });
    }

    const computedTotal = normalizedItems.reduce((sum, i) => sum + i.price, 0);
    const providedTotal = Number(total);
    const finalTotal = Number.isFinite(providedTotal) && providedTotal >= 0 ? providedTotal : computedTotal;

    const title =
      normalizedItems.length === 1
        ? normalizedItems[0].name
        : `${normalizedItems[0].name} + ${normalizedItems.length - 1} more`;

    const servicesLabel = normalizedItems.map((i) => i.name).join(', ');
    const description = normalizedItems.map((i) => `${i.name} (INR ${i.price})`).join('; ');

    const request = await Request.create({
      title,
      description,
      clientName: req.user?.name || 'Client',
      clientEmail: req.user?.email || '',
      servicesLabel,
      total: finalTotal,
      status: 'pending',
      user: req.user?.name || req.user?.email || String(req.user?._id || ''),
    });

    const deliveryDeadline = new Date(Date.now() + 24 * 60 * 60 * 1000);

    return res.status(201).json({
      message: 'Request submitted successfully',
      request,
      deliveryDeadline,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create request', error: error.message });
  }
}

async function getRequestStats(req, res) {
  try {
    const [total, pending, inProgress, completed] = await Promise.all([
      Request.countDocuments(),
      Request.countDocuments({ status: 'pending' }),
      Request.countDocuments({ status: 'in_progress' }),
      Request.countDocuments({ status: 'completed' }),
    ]);

    const payload = { total, pending, in_progress: inProgress, completed };
    if (process.env.NODE_ENV !== 'production') {
      console.log('[API] GET /requests/stats →', payload);
    }
    return res.json(payload);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load request stats', error: error.message });
  }
}

async function getRequestAnalytics(req, res) {
  try {
    const totalRequests = await Request.countDocuments();
    const completedRequests = await Request.countDocuments({ status: 'completed' });

    const revenueAgg = await Request.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, revenue: { $sum: '$total' } } },
    ]);
    const revenue = revenueAgg.length ? revenueAgg[0].revenue : 0;

    return res.json({
      totalRequests,
      completedRequests,
      revenue,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load analytics', error: error.message });
  }
}

async function getRequests(req, res) {
  try {
    const requests = await Request.find().sort({ createdAt: -1 }).lean();
    return res.json({ requests });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load requests', error: error.message });
  }
}

async function updateRequestStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'in_progress', 'completed'].includes(status)) {
      return res.status(400).json({ message: 'status must be pending, in_progress, or completed' });
    }

    const doc = await Request.findById(id);
    if (!doc) {
      return res.status(404).json({ message: 'Request not found' });
    }

    doc.status = status;
    await doc.save();

    if (doc.orderId) {
      await Order.findByIdAndUpdate(doc.orderId, { status });
    }

    return res.json({ request: doc });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update request', error: error.message });
  }
}

module.exports = {
  createRequest,
  getRequestStats,
  getRequestAnalytics,
  getRequests,
  updateRequestStatus,
};

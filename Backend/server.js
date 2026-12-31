const app = require('./app');
const connectDB = require('./config/db');
const Order = require('./models/Order');
const Request = require('./models/Request');

const PORT = process.env.PORT || 5000;

async function migrateLegacyData() {
  await Order.updateMany({ status: 'approved' }, { $set: { status: 'completed' } });
  await Order.updateMany({ status: 'rejected' }, { $set: { status: 'pending' } });
  await Request.updateMany({ status: 'approved' }, { $set: { status: 'completed' } });
  await Request.updateMany({ status: 'rejected' }, { $set: { status: 'pending' } });

  const cursor = Request.find().cursor();
  for await (const r of cursor) {
    let save = false;
    if (!r.title) {
      r.title = 'Untitled';
      save = true;
    }
    if (!r.clientName) {
      r.clientName = r.user || 'Unknown';
      save = true;
    }
    if (r.clientEmail == null) {
      r.clientEmail = '';
      save = true;
    }
    if (!r.servicesLabel) {
      r.servicesLabel = r.title || '';
      save = true;
    }
    if (r.total == null || Number.isNaN(Number(r.total))) {
      r.total = 0;
      save = true;
    }
    if (!['pending', 'in_progress', 'completed'].includes(r.status)) {
      r.status = 'pending';
      save = true;
    }
    if (save) await r.save();
  }
}

connectDB()
  .then(async () => {
    try {
      await migrateLegacyData();
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    } catch (error) {
      console.error(`Startup migration failed: ${error.message}`);
      process.exit(1);
    }
  })
  .catch((error) => {
    console.error(`Database connection failed: ${error.message}`);
    process.exit(1);
  });

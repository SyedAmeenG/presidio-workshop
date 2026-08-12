const mongoose = require('mongoose');
const dns = require('dns');

// Configure reliable DNS servers (Google 8.8.8.8 & Cloudflare 1.1.1.1) to resolve SRV records on Windows
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
  dns.setDefaultResultOrder('ipv4first');
} catch (e) {
  // Ignore fallback
}

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✓ MongoDB Atlas Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`✖ MongoDB Atlas Connection Issue: ${error.message}`);
    console.log(`
-----------------------------------------------------------------------
📌 ATLAS NETWORK ACCESS INSTRUCTION:
If you see an IP Whitelist error, please ensure your IP address (or 0.0.0.0/0)
is added in MongoDB Atlas Dashboard -> Network Access -> Add IP Address.
-----------------------------------------------------------------------
    `);
  }
};

module.exports = connectDB;

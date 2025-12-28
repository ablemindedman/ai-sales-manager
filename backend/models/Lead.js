const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  phone: String,
  email: String,
  source: { type: String, enum: ['WhatsApp', 'Web', 'Social'], required: true },
  status: { type: String, enum: ['New', 'Qualified', 'Follow-up', 'Converted'], default: 'New' },
  intent: { type: Number, min: 0, max: 100, default: 0 },
  lastMessage: String,
  conversation: [{
    message: String,
    sender: { type: String, enum: ['user', 'ai'] },
    timestamp: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lead', leadSchema);
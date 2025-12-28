const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  businessName: String,
  businessType: String,
  businessDescription: String,
  primaryGoal: String,
  location: String,
  generatedAssets: {
    whatsappScript: String,
    miniWebsiteCopy: {
      hero: String,
      subHero: String,
      features: [String],
      cta: String
    },
    adCopy: String,
    videoAdScript: String,
    businessDescription: String,
    services: [String]
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
const express = require('express');
const axios = require('axios');
const { GoogleGenAI } = require('@google/genai');
const Lead = require('../models/Lead');
const User = require('../models/User');

const router = express.Router();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// WhatsApp webhook verification
router.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// Handle incoming messages
router.post('/webhook', async (req, res) => {
  const body = req.body;

  if (body.object === 'whatsapp_business_account') {
    body.entry.forEach(entry => {
      entry.changes.forEach(change => {
        if (change.value.messages) {
          change.value.messages.forEach(async message => {
            await handleMessage(message, change.value.metadata.phone_number_id);
          });
        }
      });
    });
    res.sendStatus(200);
  } else {
    res.sendStatus(404);
  }
});

async function handleMessage(message, phoneNumberId) {
  const from = message.from;
  const msgBody = message.text?.body;

  if (!msgBody) return;

  // Find user by phone or create lead
  let lead = await Lead.findOne({ phone: from });
  let userId = null;

  if (lead) {
    userId = lead.userId;
  } else {
    // Create new lead
    lead = new Lead({
      name: 'Unknown',
      phone: from,
      source: 'WhatsApp',
      lastMessage: msgBody,
      conversation: [{ message: msgBody, sender: 'user' }]
    });
    await lead.save();
    // For demo, assign to first user or handle appropriately
    const user = await User.findOne();
    if (user) {
      lead.userId = user._id;
      await lead.save();
      userId = user._id;
    }
  }

  // Generate AI response
  const user = await User.findById(userId);
  if (user) {
    const context = `Business: ${user.businessName} - ${user.businessDescription}\nCustomer message: ${msgBody}`;
    const response = await generateResponse(context);

    // Send response back via WhatsApp
    await sendWhatsAppMessage(phoneNumberId, from, response);

    // Update lead
    lead.conversation.push({ message: response, sender: 'ai' });
    lead.lastMessage = response;
    await lead.save();
  }
}

async function generateResponse(context) {
  const prompt = `You are a helpful AI sales assistant. Respond professionally to: ${context}`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  return response.response.text();
}

async function sendWhatsAppMessage(phoneNumberId, to, message) {
  const url = `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`;
  const data = {
    messaging_product: 'whatsapp',
    to: to,
    text: { body: message }
  };

  await axios.post(url, data, {
    headers: {
      'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json'
    }
  });
}

module.exports = router;
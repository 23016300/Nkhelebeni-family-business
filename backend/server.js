require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Contact Form Route
app.post('/api/contact', (req, res) => {
  const { name, email, service, message } = req.body;

  // Validation
  if (!name || !email || !service || !message) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address.' });
  }

  // 📩 Log submission (replace with Nodemailer/EmailJS later)
  console.log('\n📩 NEW INQUIRY RECEIVED:');
  console.log(`👤 Name: ${name}`);
  console.log(`📧 Email: ${email}`);
  console.log(`🛠️ Service: ${service}`);
  console.log(`💬 Message: ${message}`);
  console.log('─'.repeat(40));

  res.status(200).json({ 
    success: true, 
    message: 'Inquiry sent successfully! We\'ll contact you within 24 hours.' 
  });
});

// ✅ FIXED: Use '/{*path}' or just serve index.html for unknown routes
app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
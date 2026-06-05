const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('contact', { sent: false });
});

router.post('/', (req, res) => {
  const { name, company, phone, email, message } = req.body;
  console.log('Yangi so\'rov:', { name, company, phone, email, message });
  res.render('contact', { sent: true });
});

module.exports = router;

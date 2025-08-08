var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/node', function(req, res, next){
  const nodemailer = require("nodemailer");

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "harshprajapati4258@gmail.com",
    pass: "oypu nioo bdre dzts",
  },
});

// Wrap in an async IIFE so we can use await.
(async () => {
  const info = await transporter.sendMail({
    from: '"Maddison Foo Koch" <harshprajapati4258@gmail.com>',
    to: "kirtanthakkar1202@gmail.com",
    subject: "Hello ✔",
    text: "pass:- 1234", // plain‑text body
    html: "<b>Hello world?</b>", // HTML body
  });

  console.log("Message sent:", info.messageId);
})();
})
module.exports = router;
console.log('http://127.0.0.1:3000')
// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const Stripe = require("stripe");
const bodyParser = require("body-parser");

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const stripe = new Stripe("sk_test_51NbRXnGrUyf8xkB9QZp4kvUhYd7KqGWR7HHTgkVhHmpRny6LafAP4LKwJsipTHW7kWnsxhPMs0VfFPPjSaL7iKVg00vSXhYfQy");

app.get("/", (req, res) => {
  res.send("Stripe Wallet API is running ✅");
});

// Create a Payment Intent
// Example Express backend route
app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount, // should be in the smallest currency unit (paisa)
      currency, // 'pkr'
      payment_method_types: ['card'],
    });

    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).send({ error: error.message });
  }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

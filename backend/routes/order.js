const router = require("express").Router();
const Order = require("../models/order");
const { authenticateToken } = require("./userAuth");
const Book = require("../models/book");
const User = require("../models/user");
const order = require("../models/order");
const book = require("../models/book");
const stripe = require("stripe") (process.env.STRIPE_SECRET);
const axios = require('axios');     // For Node.js (backend)


//Place order
router.post("/place-order", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;
    const { order } = req.body;
    for (const orderData of order) {
      const newOrder = new Order({ user: id, book: orderData._id });
      const orderDataFromDb = await newOrder.save();
      //saving order in user model
      await User.findByIdAndUpdate(id, {
        $push: { orders: orderDataFromDb._id },
      });
      //clearing cart
      await User.findByIdAndUpdate(id, {
        $pull: { cart: orderData._id },
      });
    }
    return res.json({
      status: "Success",
      message: "Order Placed Successfully",
    });
  } catch (error) {
return res.status(500).json({ message: "An error occurred" });
  }
});

//get order history of particular user
router.get("/get-order-history", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;
    const userData = await User.findById(id).populate({
        path: "orders",
        populate: {path: "book"},
    });

    const ordersData = userData.orders.reverse();
    return res.json({
      status: "Success",
      data: ordersData,
    });
  } catch (error) {
    return res.json(500).json({ message: "An error occured" });
  }
});

//get all orders --admin
router.get("/get-all-orders", authenticateToken, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("book")
      .populate("user")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: "Success",
      message: "Orders fetched successfully",
      data: orders,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "An error occurred" });
  }
});

//update all orders --admin
router.get("/get-all-orders", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;
    await Order.findByIdAndUpdate(id, {status: req.body.status});
  
    return res.json({
      status: "Success",
      message: "Order Updated Successfully",
    });
  } catch (error) {
    return res.json(500).json({ message: "An error occured" });
  }
});

//payment
router.post("/create-checkout-session", async (req, res) => {
  const { books } = req.body;  // Assuming client sends 'books' array

  try {
    const lineItems = books.map((book) => ({
      price_data: {
        currency: "usd", // correct spelling
        product_data: {
          name: book.title,          // assuming book has 'title'
          images: [book.url],        // assuming book has 'url' for image
        },
        unit_amount: Math.round(book.price), // price in cents
      },
      quantity: 1, // or book.quantity if you have it
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"], // correct spelling
      line_items: lineItems,
      mode: "payment",
      success_url: "http://localhost:5173/cart", // update with your frontend success page
      cancel_url: "http://localhost:3000/cancel",   // update with your frontend cancel page
    });

    res.json({ sessionId: session.id }); // client expects 'sessionId' key
  } catch (error) {
    console.error("Stripe checkout session error:", error);
    res.status(500).json({ error: error.message });
  }
});





module.exports = router;

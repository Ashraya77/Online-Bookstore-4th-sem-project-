const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

// Put book to cart
router.put("/add-to-cart", authenticateToken, async (req, res) => {
  try {
    const { bookid, id } = req.headers;
    const userData = await User.findById(id);
    const isBookInCart = userData.cart.includes(bookid);
    if (isBookInCart) {
      return res.status(200).json({ status: "Success", message: "Book is already in Cart" });
    }
    await User.findByIdAndUpdate(id, { $push: { cart: bookid } });
    return res.status(200).json({ message: "Book added to Cart" });
  } catch (error) {
    return res.status(500).json({ message: "Error Occurred", error: error.message });
  }
});

// Remove book from cart
router.put("/remove-from-cart/:bookid", authenticateToken, async (req, res) => {
  try {
    const { bookid } = req.params;
    const { id } = req.headers;
    await User.findByIdAndUpdate(id, { $pull: { cart: bookid } });
    return res.status(200).json({ status: "Success", message: "Book removed from Cart" });
  } catch (error) {
    return res.status(500).json({ message: "Error Occurred", error: error.message });
  }
});

// Get cart of particular user
// router.get("/get-user-cart", authenticateToken, async (req, res) => {
//   try {
//     const { id } = req.headers;
//     const userData = await User.findById(id).populate("cart");
//     if (!userData) {
//       return res.status(404).json({ message: "User not found" });
//     }
//     const cart = userData.cart.reverse();  // reverse the cart array
//     return res.status(200).json({ status: "Success", data: cart });
//   } catch (error) {
//     return res.status(500).json({ message: "Error Occurred", error: error.message });
//   }
// });

router.get("/get-cart", authenticateToken, async(req, res)=>{
  try{
    const {id} = req.headers;
    const userData = await User.findById(id).populate("cart");
    const cart = userData.cart.reverse();
    return res.json({
      status:"Success",
      data:cart,
    });
  }catch(error){
    console.log(error);
    return res.status(500).json({message: "An error occured"});
  }
})

module.exports = router;

const router = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {authenticateToken} = require("./userAuth")

//Sign Up
router.post("/sign-up", async (req, res) => {
  try {
    const { username, email, password, address } = req.body;

    //check username length is more than 4
    if (username.length <= 4) {
      return res
        .status(400)
        .json({ message: "Username length should be greater than 4" });
    }

    // check username already exists ?
    const existingUsername = await User.findOne({ username: username });
    if (existingUsername) {
      return res.status(400).json({ message: "Username already exists" });
    }

    //check email already exists?
    const existingEmail = await User.findOne({ email: email });
    if (existingEmail) {
      return res.status(400).json({ message: "Email already exists" });
    }

    //check pass word length
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password length must be greater than 8 letter" });
    }

    const hashPass = await bcrypt.hash(password, 10);

    const newUser = new User({
      username: username,
      email: email,
      password: hashPass,
      address: address,
    });

    await newUser.save();
    return res.status(200).json({ message: "Sign Successfull" });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

//Sign In
router.post("/sign-in", async (req, res) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({ username });
    if (!existingUser) {
     return res.status(400).json({ message: "Invalid Credentials" });
    }

   const isMatch = await bcrypt.compare(password, existingUser.password);
    if (isMatch) {
      const authClaims = [
        { name: existingUser.username },
        { role: existingUser.role },
      ];
      const token = jwt.sign({ authClaims }, "bookStore123", { expiresIn: "30d" });
      return res.status(200).json({ id: existingUser._id, role: existingUser.role, token: token });
    } else {
      return res.status(400).json({ message: "Invalid Credentials" });
    }
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});

//get user info

router.get("/get-user-information", authenticateToken, async (req, res)=>{
  try{
    const {id} = req.headers;
    const data = await User.findById(id).select("-password");
    return res.status(200).json(data);
  }catch(error){
    res.status(500).json({message: "Internal server error"});
  }
})

//update address
router.put("/update-address", authenticateToken, async(req, res)=>{
  try{
    const {id} = req.headers;
    const {address} = req.body;
    await User.findByIdAndUpdate(id, {address: address});
    return res.status(200).json({message: "Address updated Successfully"})
  }catch(error){
    res.status(500).json({message: "Internal server error"});

  }
} )

//count users
router.get("/count-users", async (req, res) => {
  try {
    const count = await User.countDocuments();
    return res.status(200).json({ totalUsers: count });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
});


module.exports = router;

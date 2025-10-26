const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middlewares/protectMiddleware');



const RegisterUser = async (req, res) => {
    console.log("Request hit /signup");
  try {
    const { name, email, password } = req.body;

    
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please enter all fields" });
    }

    
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res
        .status(400)
        .json({ message: "User already exists. Please use another email." });
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);

    
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "User registered successfully!",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server Error", error });
  }
};




const LoginUser = async(req,res)=>{
  console.log("login hit request");
  const {email,password} = req.body;

  const user = await User.findOne({ email });
  if(!user){
    return  res.json({msg:"cant find your email"});
  }
  const ismatch = await bcrypt.compare(password, user.password);
  if(!ismatch){
    return res.json({msg:"check your password again "});
  }
  const token = jwt.sign(
  { id: user._id },              
  process.env.JWT_SECRET,        
  { expiresIn: "1d" }            
);
res.cookie("token", token, {
      httpOnly: true,
      secure: false, 
      sameSite: "lax"
    });
return res.json({msg:"login successfully"});

}


const logoutuser = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: false, // set true in production
      sameSite: "lax"
    });
    return res.status(200).json({ msg: "Logged out successfully" });
  } catch (error) {
    return res.status(500).json({ msg: "Server error during logout" });
  }
};




module.exports = {RegisterUser,LoginUser,logoutuser};

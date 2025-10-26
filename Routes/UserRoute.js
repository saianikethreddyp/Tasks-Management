const express = require("express");
const { RegisterUser,LoginUser,logoutuser } = require("../controllers/UserController");
const router = express.Router();
const authMiddleware = require("../middlewares/protectMiddleware");


router.post("/signup",RegisterUser);
router.post("/login",LoginUser);
router.post("/logout",logoutuser);
router.get("/profile",authMiddleware,(req,res)=>{
    res.status(200).json({
    msg: "Welcome to your profile!",
    userId: req.user.id
  });
})


module.exports = router;

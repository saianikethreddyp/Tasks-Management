const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/protectMiddleware");
const { createTask, getTasks,deleteTask } = require("../controllers/TaskController");

router.use(authMiddleware);


router.post("/insert", createTask);    
router.get("/get", getTasks);  
router.delete("/:id", deleteTask);


module.exports = router;

const express = require('express');
const app = express();
const connectDB = require("./mongo.js");
const UserRoutes = require("./Routes/UserRoute.js");
const Cookie = require("cookie-parser");
const cookieParser = require('cookie-parser');
const TaskRoutes = require("./Routes/Tasksroute.js");


app.use(cookieParser());
app.use(express.json());
require("dotenv").config();



app.use("/users",UserRoutes);
app.use("/Tasks",TaskRoutes);





const startServer = async () => {
  await connectDB();
  app.listen(3058, () => {
    console.log("Server running on port 5000");
  });
};

startServer();

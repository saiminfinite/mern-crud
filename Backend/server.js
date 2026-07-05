const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRouter = require("./Routers/userRouter");

connectDB();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use("/", userRouter);

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});

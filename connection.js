const mongoose = require("mongoose");
const dotenv = require("dotenv");


dotenv.config();

const connection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
  } catch (e) {
    console.error("Connection error:", e);
  }
};

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
});

const User = mongoose.model("User", userSchema);

connection();

module.exports = User;

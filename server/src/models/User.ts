import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    allowNull: false,
    required: true,
  },
  email: {
    type: String,
    allowNull: false,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    allowNull: false,
    required: true,
  },
  otp: {
    type: String,
    allowNull: true,
    required: false,
  },
});

const User = mongoose.model("User", UserSchema);

export default User;

const jwt = require("jsonwebtoken");
const ApiError = require("../error/ApiError");
require("dotenv").config();

exports.generateToken = (userInfo) => {
  try {
    return jwt.sign(
      {
        id: userInfo.id,
        email: userInfo.email,
        role: userInfo.role,
      },
      process.env.TOKEN_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
    );
  } catch (error) {
    console.error("Error generating token:", error);
    throw new ApiError(500, "Token generation failed");
  }
};

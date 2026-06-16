import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  try {
    let token;

    console.log("Authorization Header:", req.headers.authorization);

if (
  req.headers.authorization &&
  req.headers.authorization.startsWith("Bearer")
) {
  token = req.headers.authorization.split(" ")[1];

  console.log("JWT_SECRET:", process.env.JWT_SECRET);
  console.log("Token:", token);

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET
  );

  console.log("Decoded:", decoded);

  req.user = await User.findById(decoded.id).select("-password");

  next();
} else {
      return res.status(401).json({
        message: "Not authorized, no token",
      });
    }
  } catch (error) {

     console.log("JWT ERROR:", error.message);
    return res.status(401).json({
      message: "Not authorized, token failed",
    });
  }
};

export default protect;
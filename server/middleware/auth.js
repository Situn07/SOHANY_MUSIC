import jwt from "jsonwebtoken";
import config from "../config/config.js";
import User from "../models/User.js";


const auth = (roles = []) => async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Unauthorized" });

    const decoded = jwt.verify(token, config.secretkey);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "Unauthorized" });

    if (roles.length && !roles.includes(user.role)) {
      return res.status(403).json({ message: "You are not authorized" });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "You are not authorized" });
  }
};

export default auth

// Bearer 

const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res
      .status(401)
      .json({ message: "Not authorized to access this route" });
  }

  try {
    const JWT_SECRET =
      "f35577815992431f99f84f349136508f59b234b544e68052dbe4298c0bb0b72c3ce30d9f7dffdd90004cf2a984a25eb7ea5e9919dc2cf15f90f1b6be43dff238";

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Not authorized to access this route" });
  }
};

exports.ministerOnly = (req, res, next) => {
  if (req.user && req.user.role === "minister") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Minister only route." });
  }
};

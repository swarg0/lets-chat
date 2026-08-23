import auth from "../config/firebase-config.js";

export const VerifyToken = async (req, res, next) => {
  const authorization = req.headers.authorization;

  // Allow requests that don't have an authorization header
  if (!authorization) {
    return next();
  }

  const token = authorization.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decodeValue = await auth.verifyIdToken(token);

    if (decodeValue) {
      req.user = decodeValue;
      return next();
    }

    return res.status(401).json({ message: "Unauthorized" });
  } catch (e) {
    console.log("Token verification error:", e.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const VerifySocketToken = async (socket, next) => {
  const token = socket.handshake.auth?.token;

  if (!token) {
    return next(new Error("Authentication token missing"));
  }

  try {
    const decodeValue = await auth.verifyIdToken(token);

    if (decodeValue) {
      socket.user = decodeValue;
      return next();
    }

    return next(new Error("Unauthorized"));
  } catch (e) {
    console.log("Socket token verification error:", e.message);
    return next(new Error("Invalid token"));
  }
};
import auth from "../config/firebase-config.js";

export const VerifyToken = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({
      message: "Authorization token required",
    });
  }

  const parts = authorization.split(" ");

  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({
      message: "Invalid authorization format",
    });
  }

  const token = parts[1];

  try {
    const decodeValue = await auth.verifyIdToken(token);

    if (!decodeValue) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    req.user = decodeValue;
    next();
  } catch (e) {
    console.log("Token verification error:", e.message);

    return res.status(401).json({
      message: "Invalid token",
    });
  }
};

export const VerifySocketToken = async (socket, next) => {
  const token = socket.handshake.auth?.token;

  if (!token) {
    return next(new Error("Authentication token missing"));
  }

  try {
    const decodeValue = await auth.verifyIdToken(token);

    if (!decodeValue) {
      return next(new Error("Unauthorized"));
    }

    socket.user = decodeValue;
    next();
  } catch (e) {
    console.log("Socket token verification error:", e.message);

    return next(new Error("Invalid token"));
  }
};
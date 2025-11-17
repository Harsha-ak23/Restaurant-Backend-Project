import JWT from "jsonwebtoken";

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers["authorization"].split(" ")[1];
    JWT.verify(token, process.env.JWT_SECRET, (err, decode) => {
      if (err) {
        return res.status(401).json({
          success: false,
          message: "Un-Authorized User",
          err,
        });
      } else {
        req.user = decode;
        next();
      }
    });
  } catch (error) {
    console.error("Error in Auth Middleware : ", error.message);
    res
      .status(500)
      .json({ success: false, message: "Error in Auth Middleware", error });
  }
};

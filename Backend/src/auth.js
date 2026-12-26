const jwt = require("jsonwebtoken");
const User = require("./models/User");

const fail = (status, message) => {
  throw Object.assign(new Error(message), { status });
};

const secret = () => process.env.JWT_SECRET;
const sign = (user, expiresIn) => jwt.sign({ id: String(user._id), role: user.role }, secret(), { expiresIn });

/** A one hour access token for the app, and a refresh cookie scripts cannot read. */
function startSession(res, user) {
  res.cookie("refreshToken", sign(user, "24h"), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 3600 * 1000,
  });
  return sign(user, "1h");
}

/** The account a token belongs to, read from the database so archiving takes effect at once. */
async function userFrom(token) {
  let id;
  try {
    id = jwt.verify(token ?? "", secret(), { algorithms: ["HS256"] }).id;
  } catch {
    fail(401, "Invalid token");
  }
  const user = await User.findById(id);
  return user && !user.archived ? user : fail(401, "Access denied");
}

/** Requires the access token the app sends in the Authorization header. */
const signedIn = async (req, res, next) => {
  req.user = await userFrom(req.headers.authorization?.replace(/^Bearer /, ""));
  next();
};

const adminOnly = [signedIn, (req, res, next) => (req.user.role === "Admin" ? next() : fail(403, "Unauthorized"))];

module.exports = { fail, startSession, userFrom, signedIn, adminOnly, sign };

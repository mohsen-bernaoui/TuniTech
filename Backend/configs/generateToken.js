const jwt = require("jsonwebtoken");
const generateTokens = (user) => {
  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "12h" }
  );
  const refreshToken = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
  );
  return { token, refreshToken };
};
module.exports = generateTokens;

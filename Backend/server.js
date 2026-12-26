require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const app = require("./app");
const User = require("./src/models/User");

async function main() {
  const { MONGO_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, PORT = 3000 } = process.env;
  if (!MONGO_URI || !JWT_SECRET) throw new Error("MONGO_URI and JWT_SECRET are required, see .env.example");
  await mongoose.connect(MONGO_URI);

  // The first administrator comes from the environment; nobody can sign up as one.
  if (ADMIN_EMAIL && ADMIN_PASSWORD && !(await User.exists({ role: "Admin" }))) {
    await User.create({
      email: ADMIN_EMAIL.toLowerCase(),
      password: await bcrypt.hash(ADMIN_PASSWORD, 12),
      firstName: "Admin",
      lastName: "Account",
      dob: "1990-01-01",
      gender: "Male",
      role: "Admin",
    });
  }
  app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

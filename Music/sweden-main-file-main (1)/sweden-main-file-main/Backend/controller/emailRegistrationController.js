import emailRegistration from "../Models/emailRegistration.js"
import jwt from "jsonwebtoken";

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

export const registerEmailUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const existingUser = await emailRegistration.findOne({ email });
    if (existingUser)
      return res.status(400).json({ error: "Email already exists" });

    const user = await emailRegistration.create({ fullName, email, password });
    const token = generateToken(user);

    res.status(201).json({ success: true, user, token });
  } catch (err) {
    console.error("❌ Register error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

export const loginEmailUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await emailRegistration.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ error: "Invalid password" });

    const token = generateToken(user);
    res.json({ success: true, user, token });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
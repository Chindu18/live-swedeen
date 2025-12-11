import admin from "../firebaseAdmin.js";
import jwt from "jsonwebtoken";
import Account from "../models/Account.js";

// Register or login with email/password (frontend does Firebase Auth)
export const emailLogin = async (req, res) => {
  const { token } = req.body; // frontend sends Firebase ID token
  if (!token) return res.status(400).json({ error: "Token required" });

  try {
    const decoded = await admin.auth().verifyIdToken(token);

    // Check if account exists in MongoDB
    let account = await Account.findOne({ uid: decoded.uid });
    if (!account) {
      account = await Account.create({
        uid: decoded.uid,
        email: decoded.email,
        fullName: decoded.name || "",
        loginMethod: "email",
      });
    }

    // Issue custom JWT for your app
    const appToken = jwt.sign(
      { uid: account.uid, email: account.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token: appToken, account });
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "Invalid Firebase token" });
  }
};

// Google login (same flow, frontend gets Firebase ID token)
export const googleLogin = async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: "Token required" });

  try {
    const decoded = await admin.auth().verifyIdToken(token);

    // Check or create account
    let account = await Account.findOne({ uid: decoded.uid });
    if (!account) {
      account = await Account.create({
        uid: decoded.uid,
        email: decoded.email,
        fullName: decoded.name || "",
        loginMethod: "google",
      });
    }

    const appToken = jwt.sign(
      { uid: account.uid, email: account.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token: appToken, account });
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "Invalid Firebase token" });
  }
};

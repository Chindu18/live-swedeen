// controllers/accountController.js
import admin from "../config/firebaseAdminConfig.js";
import jwt from "jsonwebtoken";
import Account from "../Models/Account.js";

// 🔹 Common logic for both email + google login
export const verifyFirebaseAndSave = async (token, method) => {
  const decoded = await admin.auth().verifyIdToken(token);
  let account = await Account.findOne({ uid: decoded.uid });

  if (!account) {
    account = await Account.create({
      uid: decoded.uid,
      email: decoded.email,
      fullName: decoded.name || "",
      loginMethod: method,
    });
  }

  const appToken = jwt.sign(
    { uid: account.uid, email: account.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return { account, appToken };
};

// 🔹 Email login/register
export const accountEmailLogin = async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: "Firebase token required" });

  try {
    const { account, appToken } = await verifyFirebaseAndSave(token, "email");
    res.json({ success: true, token: appToken, account });
  } catch (err) {
    console.error("❌ Email login error:", err);
    res.status(401).json({ error: "Invalid Firebase token" });
  }
};

// 🔹 Google login
export const accountGoogleLogin = async (req, res) => {
  const { token } = req.body;
  if (!token) return res.status(400).json({ error: "Firebase token required" });

  try {
    const { account, appToken } = await verifyFirebaseAndSave(token, "google");
    res.json({ success: true, token: appToken, account });
  } catch (err) {
    console.error("❌ Google login error:", err);
    res.status(401).json({ error: "Invalid Firebase token" });
  }
};

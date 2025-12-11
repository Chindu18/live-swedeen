import express from "express";
import {
  registerEmailUser,
  loginEmailUser,
} from "../controller/emailRegistrationController.js";

const emailRegistrationRoutes = express.Router();

// 🔹 Unique routes for clarity
emailRegistrationRoutes.post("/email-register", registerEmailUser);
emailRegistrationRoutes.post("/email-login", loginEmailUser);

export default emailRegistrationRoutes;
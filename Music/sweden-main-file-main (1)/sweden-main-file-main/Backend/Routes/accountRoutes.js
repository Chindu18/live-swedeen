// routes/accountRoutes.js
import express from "express";
import { accountEmailLogin, accountGoogleLogin } from "../controller/accountController.js";

const accountrouter = express.Router();

accountrouter.post("/email-login", accountEmailLogin);
accountrouter.post("/google-login", accountGoogleLogin);

export default accountrouter;

import express from "express";
import { getBookingsByEmail } from "../controller/bookingController.js";

const router = express.Router();

// GET ALL BOOKINGS FOR ONE USER
router.get("/by-email/:email", getBookingsByEmail);

export default router;

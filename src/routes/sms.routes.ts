import { Router } from "express";
import {
  sendSMSController,
  verifyOTPController,
} from "../controllers/sms.controller";
import { authMiddleware } from "../middlewares/auth.middlewares";

const smsRoutes = Router();

smsRoutes.get("/send-otp", authMiddleware, sendSMSController);
smsRoutes.post("/verify-otp", authMiddleware, verifyOTPController);

export default smsRoutes;

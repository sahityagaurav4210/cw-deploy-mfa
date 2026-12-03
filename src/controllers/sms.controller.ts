import { Request, Response } from "express";
import ApiClient from "../app/api";
import { AppEnvironments, HttpStatus, HttpStatusCode } from "../app/constants";
import SMSService from "../services/impl/sms.services";
import { randomInt } from "node:crypto";
import { getOTPSMSMessage } from "../utils/sms.utils";
import CryptoUtils from "../utils/crypto.utils";
import { redisClient } from "../config/redis.config";
import { logger } from "../config/logger.config";
import { SMSRecords } from "../db";

export async function sendSMSController(
  request: Request,
  response: Response,
): Promise<Response> {
  const fromPhone = process.env.FROM;
  const toPhone = process.env.TO;
  const requestId = (request.headers["x-request-id"] || "N/A") as string;

  if (!fromPhone || !toPhone) {
    const reply = new ApiClient(
      HttpStatus.CLIENT_ERR,
      "Please provide required details",
      requestId,
    );

    return response.status(HttpStatusCode.BAD_REQUEST).json(reply.toJSON());
  }

  const smsService = new SMSService();
  const appEnv = process.env.APP_ENV ?? "local";
  const otp =
    appEnv === AppEnvironments.LOCAL
      ? process.env.DEFAULT_OTP || "123456"
      : randomInt(100000, 999999).toString();
  const otpId = Date.now().toString();
  const encryptedOtp = CryptoUtils.encrypt(otp);
  const redisOTPKey = `otp:${otpId}`;

  await redisClient.setex(
    redisOTPKey,
    Number.parseInt(process.env.REDIS_TTL || "5"),
    encryptedOtp,
  );

  if (appEnv !== AppEnvironments.LOCAL) {
    const res = await smsService.sendSMS(
      toPhone,
      fromPhone,
      getOTPSMSMessage(otp),
    );

    await SMSRecords.create({ otpId, verified: false, smsSId: res.sid });
    logger.info(
      `SMS sent successfully to ${toPhone} bearing OTP ID ${otpId} and SID ${res.sid}.`,
    );
  }

  await SMSRecords.create({ otpId, verified: false });
  logger.info(
    `[Request ID: ${requestId}] SMS sent successfully to ${toPhone} bearing OTP ID ${otpId}.`,
  );

  const reply = new ApiClient(
    HttpStatus.SUCCESS,
    "SMS sent successfully",
    requestId,
    { otpId },
  );

  return response.status(HttpStatusCode.OK).json(reply.toJSON());
}

export async function verifyOTPController(
  request: Request,
  response: Response,
): Promise<Response> {
  const reply = new ApiClient();
  const requestId = (request.headers["x-request-id"] ?? "N/A") as string;
  const { otp, otpId } = request.body ?? {};

  if (!otp || !otpId) {
    reply.setStatus(HttpStatus.CLIENT_ERR);
    reply.setMessage("Please provide all required details.");
    reply.setRequestId(requestId);

    return response.status(HttpStatusCode.BAD_REQUEST).json(reply.toJSON());
  }

  const smsService = new SMSService();
  const redisOTPKey = `otp:${otpId}`;

  if (!(await smsService.verifyOTP(otpId, otp))) {
    reply.setStatus(HttpStatus.CLIENT_ERR);
    reply.setMessage("Invalid OTP or the provided OTP has been expired");
    reply.setRequestId(requestId);

    return response.status(HttpStatusCode.BAD_REQUEST).json(reply.toJSON());
  }

  await redisClient.del(redisOTPKey);
  await SMSRecords.update(
    { verified: true, verifiedAt: new Date() },
    { where: { otpId } },
  );

  logger.info(
    `[Request ID: ${requestId}] OTP verified successfully for OTP ID ${otpId}.`,
  );

  reply.setStatus(HttpStatus.SUCCESS);
  reply.setMessage("OTP verified successfully");
  reply.setRequestId(requestId);
  return response.status(HttpStatusCode.OK).json(reply.toJSON());
}

import { redisClient } from "../../config/redis.config";
import smsClient from "../../config/twilio.config";
import CryptoUtils from "../../utils/crypto.utils";
import { ISMS, ISendSMSResult } from "../interfaces/sms.interface";

class SMSService implements ISMS {
  public async sendSMS(
    toPhoneNo: string,
    fromPhoneNo: string,
    message: string,
  ): Promise<ISendSMSResult> {
    const response = await smsClient.messages.create({
      to: toPhoneNo,
      body: message,
      from: fromPhoneNo,
    });

    return {
      sid: response.sid,
      status: response.status,
      message: response.body,
    };
  }

  public async verifyOTP(otpId: string, otp: string): Promise<boolean> {
    const redisOTPKey = `otp:${otpId}`;
    const encryptedOTP = await redisClient.get(redisOTPKey);

    if (!encryptedOTP) return false;

    const decryptedOTP = CryptoUtils.decrypt(encryptedOTP);

    return decryptedOTP === otp;
  }
}

export default SMSService;

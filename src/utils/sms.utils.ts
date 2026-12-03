import { otpSMSTemplate } from "../templates/sms.templates";

export function getOTPSMSMessage(otp: string): string {
  const finalMessage = otpSMSTemplate.replace("{{otp}}", otp);
  return finalMessage;
}

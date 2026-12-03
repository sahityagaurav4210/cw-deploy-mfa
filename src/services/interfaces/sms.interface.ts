export interface ISMS {
  sendSMS: (
    toPhoneNo: string,
    fromPhoneNo: string,
    message: string,
  ) => Promise<Record<string, any>>;

  verifyOTP: (otpId: string, otp: string) => Promise<boolean>;
}

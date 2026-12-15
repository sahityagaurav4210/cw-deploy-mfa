export interface ISendSMSResult {
  sid: string;
  status: string;
  message: string;
}

export interface ISMS {
  sendSMS: (
    toPhoneNo: string,
    fromPhoneNo: string,
    message: string,
  ) => Promise<ISendSMSResult>;

  verifyOTP: (otpId: string, otp: string) => Promise<boolean>;
}

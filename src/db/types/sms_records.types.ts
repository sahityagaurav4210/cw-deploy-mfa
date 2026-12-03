export interface ISMSRecords {
  id?: number;
  smsSId?: string;
  otpId: string;
  verified?: boolean;
  verifiedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

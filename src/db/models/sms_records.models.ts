import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../config/database.config";
import { ISMSRecords } from "../types/sms_records.types";

class SMSRecords extends Model<ISMSRecords> implements ISMSRecords {
  declare public id: number;
  declare public smsSId: string;
  declare public otpId: string;
  declare public verified: boolean;
  declare public verifiedAt: Date;
  declare public readonly createdAt: Date;
  declare public readonly updatedAt: Date;
}

SMSRecords.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    smsSId: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: null,
    },
    otpId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    verified: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    verifiedAt: {
      type: DataTypes.DATE,
      defaultValue: null,
    },
  },
  {
    sequelize,
    tableName: "sms_records",
    timestamps: true,
  },
);

export default SMSRecords;

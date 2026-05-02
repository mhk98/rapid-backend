module.exports = (sequelize, DataTypes) => {
  const MedicalReport = sequelize.define("MedicalReport", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    appointmentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },
    applicantId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    reportNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    testDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    resultStatus: {
      type: DataTypes.ENUM("fit", "unfit", "pending", "retest"),
      allowNull: false,
      defaultValue: "pending",
    },
    remarks: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    issuedBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  });

  return MedicalReport;
};

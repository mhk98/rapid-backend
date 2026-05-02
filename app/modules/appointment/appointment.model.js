module.exports = (sequelize, DataTypes) => {
  const Appointment = sequelize.define("Appointment", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
    },
    applicantId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    medicalCenterId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    slipNumber: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    appointmentDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    appointmentTime: {
      type: DataTypes.TIME,
      allowNull: true,
    },
    paymentStatus: {
      type: DataTypes.ENUM("unpaid", "paid", "refunded"),
      allowNull: false,
      defaultValue: "unpaid",
    },
    status: {
      type: DataTypes.ENUM("scheduled", "completed", "cancelled", "no_show"),
      allowNull: false,
      defaultValue: "scheduled",
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  });

  return Appointment;
};

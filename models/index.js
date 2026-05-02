const db = require("../db/db");
const { DataTypes } = require("sequelize");

db.user = require("../app/modules/user/user.model")(db.sequelize, DataTypes);
db.applicant = require("../app/modules/applicant/applicant.model")(
  db.sequelize,
  DataTypes,
);
db.medicalCenter = require("../app/modules/medicalCenter/medicalCenter.model")(
  db.sequelize,
  DataTypes,
);
db.appointment = require("../app/modules/appointment/appointment.model")(
  db.sequelize,
  DataTypes,
);
db.medicalReport = require("../app/modules/medicalReport/medicalReport.model")(
  db.sequelize,
  DataTypes,
);

db.applicant.hasMany(db.appointment, { foreignKey: "applicantId" });
db.appointment.belongsTo(db.applicant, { foreignKey: "applicantId" });

db.medicalCenter.hasMany(db.appointment, { foreignKey: "medicalCenterId" });
db.appointment.belongsTo(db.medicalCenter, { foreignKey: "medicalCenterId" });

db.applicant.hasMany(db.medicalReport, { foreignKey: "applicantId" });
db.medicalReport.belongsTo(db.applicant, { foreignKey: "applicantId" });

db.appointment.hasOne(db.medicalReport, { foreignKey: "appointmentId" });
db.medicalReport.belongsTo(db.appointment, { foreignKey: "appointmentId" });

db.user.hasMany(db.medicalReport, { foreignKey: "issuedBy" });
db.medicalReport.belongsTo(db.user, { foreignKey: "issuedBy" });

module.exports = db;

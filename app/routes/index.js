const express = require("express");
const UserRoutes = require("../modules/user/user.routes");
const ApplicantRoutes = require("../modules/applicant/applicant.routes");
const MedicalCenterRoutes = require("../modules/medicalCenter/medicalCenter.routes");
const AppointmentRoutes = require("../modules/appointment/appointment.routes");
const MedicalReportRoutes = require("../modules/medicalReport/medicalReport.routes");

const router = express.Router();

const moduleRoutes = [
  {
    path: "/",
    route: UserRoutes,
  },
  {
    path: "/applicants",
    route: ApplicantRoutes,
  },
  {
    path: "/medical-centers",
    route: MedicalCenterRoutes,
  },
  {
    path: "/appointments",
    route: AppointmentRoutes,
  },
  {
    path: "/medical-reports",
    route: MedicalReportRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

module.exports = router;

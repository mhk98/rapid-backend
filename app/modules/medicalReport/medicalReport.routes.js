const router = require("express").Router();
const auth = require("../../middlewares/auth");
const { ENUM_USER_ROLE } = require("../../enums/user");
const MedicalReportController = require("./medicalReport.controller");

const staffRoles = [
  ENUM_USER_ROLE.SUPER_ADMIN,
  ENUM_USER_ROLE.ADMIN,
  ENUM_USER_ROLE.MEDICAL_CENTER,
  ENUM_USER_ROLE.DOCTOR,
  ENUM_USER_ROLE.LAB_STAFF,
  ENUM_USER_ROLE.SUPPORT,
];

router.get("/passport/:passportNumber", MedicalReportController.getByPassportNumber);
router.post("/", auth(...staffRoles), MedicalReportController.create);
router.get("/", auth(...staffRoles), MedicalReportController.getAll);
router.get("/:id", auth(...staffRoles), MedicalReportController.getById);
router.patch("/:id", auth(...staffRoles), MedicalReportController.update);
router.delete(
  "/:id",
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.ADMIN),
  MedicalReportController.remove,
);

module.exports = router;

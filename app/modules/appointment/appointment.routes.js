const router = require("express").Router();
const auth = require("../../middlewares/auth");
const { ENUM_USER_ROLE } = require("../../enums/user");
const AppointmentController = require("./appointment.controller");

const staffRoles = [
  ENUM_USER_ROLE.SUPER_ADMIN,
  ENUM_USER_ROLE.ADMIN,
  ENUM_USER_ROLE.MEDICAL_CENTER,
  ENUM_USER_ROLE.SUPPORT,
];

router.post("/", auth(...staffRoles), AppointmentController.create);
router.get("/", auth(...staffRoles), AppointmentController.getAll);
router.get("/:id", auth(...staffRoles), AppointmentController.getById);
router.patch("/:id", auth(...staffRoles), AppointmentController.update);
router.delete(
  "/:id",
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.ADMIN),
  AppointmentController.remove,
);

module.exports = router;

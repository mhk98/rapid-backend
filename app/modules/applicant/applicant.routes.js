const router = require("express").Router();
const auth = require("../../middlewares/auth");
const { ENUM_USER_ROLE } = require("../../enums/user");
const ApplicantController = require("./applicant.controller");

const staffRoles = [
  ENUM_USER_ROLE.SUPER_ADMIN,
  ENUM_USER_ROLE.ADMIN,
  ENUM_USER_ROLE.MEDICAL_CENTER,
  ENUM_USER_ROLE.SUPPORT,
];

router.post("/", auth(...staffRoles), ApplicantController.create);
router.get("/", auth(...staffRoles), ApplicantController.getAll);
router.get("/:id", auth(...staffRoles), ApplicantController.getById);
router.patch("/:id", auth(...staffRoles), ApplicantController.update);
router.delete(
  "/:id",
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.ADMIN),
  ApplicantController.remove,
);

module.exports = router;

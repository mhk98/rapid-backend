const router = require("express").Router();
const auth = require("../../middlewares/auth");
const { ENUM_USER_ROLE } = require("../../enums/user");
const MedicalCenterController = require("./medicalCenter.controller");

router.post(
  "/",
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.ADMIN),
  MedicalCenterController.create,
);
router.get(
  "/",
  auth(
    ENUM_USER_ROLE.SUPER_ADMIN,
    ENUM_USER_ROLE.ADMIN,
    ENUM_USER_ROLE.MEDICAL_CENTER,
    ENUM_USER_ROLE.SUPPORT,
  ),
  MedicalCenterController.getAll,
);
router.get(
  "/:id",
  auth(
    ENUM_USER_ROLE.SUPER_ADMIN,
    ENUM_USER_ROLE.ADMIN,
    ENUM_USER_ROLE.MEDICAL_CENTER,
    ENUM_USER_ROLE.SUPPORT,
  ),
  MedicalCenterController.getById,
);
router.patch(
  "/:id",
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.ADMIN),
  MedicalCenterController.update,
);
router.delete(
  "/:id",
  auth(ENUM_USER_ROLE.SUPER_ADMIN),
  MedicalCenterController.remove,
);

module.exports = router;

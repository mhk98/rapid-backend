const router = require("express").Router();
const auth = require("../../middlewares/auth");
const { ENUM_USER_ROLE } = require("../../enums/user");
const UserController = require("./user.controller");

router.post("/auth/register", UserController.register);
router.post("/auth/login", UserController.login);

router.get(
  "/users",
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.ADMIN),
  UserController.getAllFromDB,
);
router.get(
  "/users/:id",
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.ADMIN),
  UserController.getUserById,
);
router.patch(
  "/users/:id",
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.ADMIN),
  UserController.updateUserFromDB,
);
router.delete(
  "/users/:id",
  auth(ENUM_USER_ROLE.SUPER_ADMIN),
  UserController.deleteUserFromDB,
);

module.exports = router;

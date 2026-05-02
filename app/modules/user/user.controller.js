const catchAsync = require("../../../shared/catchAsync");
const pick = require("../../../shared/pick");
const sendResponse = require("../../../shared/sendResponse");
const { UserFilterAbleFileds } = require("./user.constants");
const UserService = require("./user.service");

const register = catchAsync(async (req, res) => {
  const result = await UserService.register(req.body);

  sendResponse(res, {
    statusCode: 201,
    message: "User registered successfully",
    data: result,
  });
});

const login = catchAsync(async (req, res) => {
  const result = await UserService.login(req.body);

  res.cookie("accessToken", result.accessToken, {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "strict",
  });

  sendResponse(res, {
    message: "User logged in successfully",
    data: result,
  });
});

const getAllFromDB = catchAsync(async (req, res) => {
  const filters = pick(req.query, UserFilterAbleFileds);
  const options = pick(req.query, ["limit", "page", "sortBy", "sortOrder"]);
  const result = await UserService.getAllFromDB(filters, options);

  sendResponse(res, {
    message: "Users fetched successfully",
    meta: result.meta,
    data: result.data,
  });
});

const getUserById = catchAsync(async (req, res) => {
  const result = await UserService.getUserById(req.params.id);

  sendResponse(res, {
    message: "User fetched successfully",
    data: result,
  });
});

const updateUserFromDB = catchAsync(async (req, res) => {
  const result = await UserService.updateUserFromDB(req.params.id, req.body);

  sendResponse(res, {
    message: "User updated successfully",
    data: result,
  });
});

const deleteUserFromDB = catchAsync(async (req, res) => {
  const result = await UserService.deleteUserFromDB(req.params.id);

  sendResponse(res, {
    message: "User deleted successfully",
    data: result,
  });
});

module.exports = {
  register,
  login,
  getAllFromDB,
  getUserById,
  updateUserFromDB,
  deleteUserFromDB,
};

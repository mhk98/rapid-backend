const { Op } = require("sequelize");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../../../helpers/jwtHelpers");
const paginationHelpers = require("../../../helpers/paginationHelper");
const ApiError = require("../../../error/ApiError");
const db = require("../../../models");
const { UserSearchAbleFields } = require("./user.constants");

const User = db.user;

const sanitizeUser = (user) => {
  const plainUser = user.get ? user.get({ plain: true }) : { ...user };
  delete plainUser.password;
  return plainUser;
};

const login = async (data) => {
  const { email, password } = data;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.scope("withPassword").findOne({ where: { email } });
  if (!user) {
    throw new ApiError(404, "No user found with this email");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Incorrect email or password");
  }

  return {
    accessToken: generateToken(user),
    user: sanitizeUser(user),
  };
};

const register = async (data) => {
  const isUserExist = await User.findOne({
    where: { email: data.email },
  });

  if (isUserExist) {
    throw new ApiError(409, "User already exists");
  }

  const result = await User.create(data);
  return sanitizeUser(result);
};

const buildWhereConditions = (filters) => {
  const { searchTerm, ...filterData } = filters;
  const where = {};

  if (searchTerm) {
    where[Op.or] = UserSearchAbleFields.map((field) => ({
      [field]: { [Op.like]: `%${searchTerm}%` },
    }));
  }

  Object.entries(filterData).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      where[key] = value;
    }
  });

  return where;
};

const getAllFromDB = async (filters, options) => {
  const { page, limit, skip } = paginationHelpers.calculatePagination(options);
  const where = buildWhereConditions(filters);

  const { rows, count } = await User.findAndCountAll({
    where,
    offset: skip,
    limit,
    order:
      options.sortBy && options.sortOrder
        ? [[options.sortBy, options.sortOrder.toUpperCase()]]
        : [["createdAt", "DESC"]],
  });

  return {
    meta: { total: count, page, limit },
    data: rows,
  };
};

const getUserById = async (id) => {
  const result = await User.findByPk(id);
  if (!result) {
    throw new ApiError(404, "User not found");
  }
  return result;
};

const updateUserFromDB = async (id, payload) => {
  const user = await getUserById(id);
  await user.update(payload);
  return getUserById(id);
};

const deleteUserFromDB = async (id) => {
  const user = await getUserById(id);
  await user.destroy();
  return { id: Number(id) };
};

module.exports = {
  login,
  register,
  getAllFromDB,
  getUserById,
  updateUserFromDB,
  deleteUserFromDB,
};

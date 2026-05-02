const { Op } = require("sequelize");
const ApiError = require("../error/ApiError");
const paginationHelpers = require("../helpers/paginationHelper");

const buildWhere = (filters, searchableFields) => {
  const { searchTerm, ...filterData } = filters;
  const where = {};

  if (searchTerm && searchableFields.length) {
    where[Op.or] = searchableFields.map((field) => ({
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

const createCrudService = (model, options = {}) => {
  const searchableFields = options.searchableFields || [];
  const include = options.include || [];

  const create = async (payload) => model.create(payload);

  const getAll = async (filters, paginationOptions) => {
    const { page, limit, skip } =
      paginationHelpers.calculatePagination(paginationOptions);

    const { rows, count } = await model.findAndCountAll({
      where: buildWhere(filters, searchableFields),
      include,
      offset: skip,
      limit,
      distinct: true,
      order:
        paginationOptions.sortBy && paginationOptions.sortOrder
          ? [[paginationOptions.sortBy, paginationOptions.sortOrder.toUpperCase()]]
          : [["createdAt", "DESC"]],
    });

    return {
      meta: { total: count, page, limit },
      data: rows,
    };
  };

  const getById = async (id) => {
    const result = await model.findByPk(id, { include });

    if (!result) {
      throw new ApiError(404, `${model.name} not found`);
    }

    return result;
  };

  const update = async (id, payload) => {
    const result = await getById(id);
    await result.update(payload);
    return getById(id);
  };

  const remove = async (id) => {
    const result = await getById(id);
    await result.destroy();
    return { id: Number(id) };
  };

  return {
    create,
    getAll,
    getById,
    update,
    remove,
  };
};

module.exports = createCrudService;

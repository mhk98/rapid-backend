const catchAsync = require("./catchAsync");
const pick = require("./pick");
const sendResponse = require("./sendResponse");

const createCrudController = (service, options = {}) => {
  const filterableFields = options.filterableFields || ["searchTerm"];
  const resourceName = options.resourceName || "Data";

  const create = catchAsync(async (req, res) => {
    const result = await service.create(req.body, req.user);

    sendResponse(res, {
      statusCode: 201,
      message: `${resourceName} created successfully`,
      data: result,
    });
  });

  const getAll = catchAsync(async (req, res) => {
    const filters = pick(req.query, filterableFields);
    const paginationOptions = pick(req.query, [
      "limit",
      "page",
      "sortBy",
      "sortOrder",
    ]);
    const result = await service.getAll(filters, paginationOptions);

    sendResponse(res, {
      message: `${resourceName} fetched successfully`,
      meta: result.meta,
      data: result.data,
    });
  });

  const getById = catchAsync(async (req, res) => {
    const result = await service.getById(req.params.id);

    sendResponse(res, {
      message: `${resourceName} fetched successfully`,
      data: result,
    });
  });

  const update = catchAsync(async (req, res) => {
    const result = await service.update(req.params.id, req.body, req.user);

    sendResponse(res, {
      message: `${resourceName} updated successfully`,
      data: result,
    });
  });

  const remove = catchAsync(async (req, res) => {
    const result = await service.remove(req.params.id);

    sendResponse(res, {
      message: `${resourceName} deleted successfully`,
      data: result,
    });
  });

  return {
    create,
    getAll,
    getById,
    update,
    remove,
  };
};

module.exports = createCrudController;

const db = require("../../../models");
const createCrudService = require("../../../shared/crudService");
const ApiError = require("../../../error/ApiError");

const baseService = createCrudService(db.appointment, {
  searchableFields: ["slipNumber"],
  include: [db.applicant, db.medicalCenter],
});

const generateSlipNumber = () =>
  `WAFID-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

const create = async (payload) => {
  const applicant = await db.applicant.findByPk(payload.applicantId);
  if (!applicant) {
    throw new ApiError(404, "Applicant not found");
  }

  const medicalCenter = await db.medicalCenter.findByPk(payload.medicalCenterId);
  if (!medicalCenter) {
    throw new ApiError(404, "Medical center not found");
  }

  const result = await db.appointment.create({
    ...payload,
    slipNumber: payload.slipNumber || generateSlipNumber(),
  });

  await applicant.update({ status: "appointed" });
  return baseService.getById(result.id);
};

module.exports = {
  ...baseService,
  create,
};

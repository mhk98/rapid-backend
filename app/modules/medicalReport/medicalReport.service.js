const db = require("../../../models");
const createCrudService = require("../../../shared/crudService");
const ApiError = require("../../../error/ApiError");

const baseService = createCrudService(db.medicalReport, {
  searchableFields: ["reportNumber"],
  include: [db.applicant, db.appointment],
});

const generateReportNumber = () =>
  `RPT-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

const create = async (payload, user) => {
  const appointment = await db.appointment.findByPk(payload.appointmentId);
  if (!appointment) {
    throw new ApiError(404, "Appointment not found");
  }

  const result = await db.medicalReport.create({
    ...payload,
    applicantId: payload.applicantId || appointment.applicantId,
    reportNumber: payload.reportNumber || generateReportNumber(),
    issuedBy: payload.issuedBy || user?.id,
  });

  await appointment.update({ status: "completed" });
  await db.applicant.update(
    { status: "reported" },
    { where: { id: result.applicantId } },
  );

  return baseService.getById(result.id);
};

const getByPassportNumber = async (passportNumber) => {
  const applicant = await db.applicant.findOne({ where: { passportNumber } });
  if (!applicant) {
    throw new ApiError(404, "Applicant not found");
  }

  const report = await db.medicalReport.findOne({
    where: { applicantId: applicant.id },
    include: [db.applicant, db.appointment],
    order: [["createdAt", "DESC"]],
  });

  if (!report) {
    throw new ApiError(404, "Medical report not found");
  }

  return report;
};

module.exports = {
  ...baseService,
  create,
  getByPassportNumber,
};

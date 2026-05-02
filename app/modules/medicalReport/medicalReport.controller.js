const catchAsync = require("../../../shared/catchAsync");
const createCrudController = require("../../../shared/crudController");
const sendResponse = require("../../../shared/sendResponse");
const MedicalReportService = require("./medicalReport.service");

const baseController = createCrudController(MedicalReportService, {
  resourceName: "Medical report",
  filterableFields: [
    "searchTerm",
    "appointmentId",
    "applicantId",
    "reportNumber",
    "testDate",
    "resultStatus",
  ],
});

const getByPassportNumber = catchAsync(async (req, res) => {
  const result = await MedicalReportService.getByPassportNumber(
    req.params.passportNumber,
  );

  sendResponse(res, {
    message: "Medical report fetched successfully",
    data: result,
  });
});

module.exports = {
  ...baseController,
  getByPassportNumber,
};

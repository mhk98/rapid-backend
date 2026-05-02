const createCrudController = require("../../../shared/crudController");
const AppointmentService = require("./appointment.service");

module.exports = createCrudController(AppointmentService, {
  resourceName: "Appointment",
  filterableFields: [
    "searchTerm",
    "applicantId",
    "medicalCenterId",
    "slipNumber",
    "appointmentDate",
    "paymentStatus",
    "status",
  ],
});

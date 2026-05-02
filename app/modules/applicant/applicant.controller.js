const createCrudController = require("../../../shared/crudController");
const ApplicantService = require("./applicant.service");

module.exports = createCrudController(ApplicantService, {
  resourceName: "Applicant",
  filterableFields: [
    "searchTerm",
    "passportNumber",
    "nationality",
    "destinationCountry",
    "travelPurpose",
    "status",
  ],
});

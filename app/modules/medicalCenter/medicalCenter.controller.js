const createCrudController = require("../../../shared/crudController");
const MedicalCenterService = require("./medicalCenter.service");

module.exports = createCrudController(MedicalCenterService, {
  resourceName: "Medical center",
  filterableFields: [
    "searchTerm",
    "code",
    "country",
    "city",
    "accreditationStatus",
    "status",
  ],
});

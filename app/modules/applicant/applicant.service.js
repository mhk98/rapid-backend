const db = require("../../../models");
const createCrudService = require("../../../shared/crudService");

module.exports = createCrudService(db.applicant, {
  searchableFields: ["fullName", "passportNumber", "email", "phone"],
});

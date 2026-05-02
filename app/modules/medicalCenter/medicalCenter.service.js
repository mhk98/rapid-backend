const db = require("../../../models");
const createCrudService = require("../../../shared/crudService");

module.exports = createCrudService(db.medicalCenter, {
  searchableFields: ["name", "code", "country", "city", "email", "phone"],
});

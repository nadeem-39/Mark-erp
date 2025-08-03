const {
  StudentSchemaValidation,
} = require("./schemaValidation/schemaValidation");

module.exports.validateStudentSchema = (req, res, next) => {
  let { error } = StudentSchemaValidation.validate(req.body);
  if (error) console.log("error in schema validation");
  next();
};

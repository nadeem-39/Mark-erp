const Joi = require("joi");

module.exports.StudentSchemaValidation = Joi.object({
  Student: Joi.object({
    code: Joi.number().required(),
    class: Joi.number().required(),
    name: Joi.string().required(),
    fatherName: Joi.string().required(),
    fatherNo: Joi.number().required(),
    studentNo: Joi.number().required(),
    entryTime: Joi.string().required(),
    exitTime: Joi.string().required(),
    admissionDate: Joi.date().required(),
    remarks: Joi.string().allow("", null),
    subjects: Joi.string().required(),
  }).required(),
});

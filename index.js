const express = require("express");
const Joi = require("joi");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");

const swaggerDocument = YAML.load("./openapi.yaml");

const app = express();
app.use(express.json());

let grades = [];

const gradeSchema = Joi.object({
  studentId: Joi.string().required(),
  subject: Joi.string().required(),
  grade: Joi.number().min(0).max(100).required()
});

app.post("/grades", (req, res) => {
  const { error } = gradeSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  grades.push(req.body);
  res.status(201).json({ message: "Grade added successfully" });
});

app.get("/grades", (req, res) => {
  res.json(grades);
});

app.get("/grades/:studentId", (req, res) => {
  const studentGrades = grades.filter(
    g => g.studentId === req.params.studentId
  );

  if (studentGrades.length === 0) {
    return res.status(404).json({ error: "Student not found" });
  }

  res.json(studentGrades);
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
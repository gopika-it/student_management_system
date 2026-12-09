const { query } = require("../config/db");

const fields = [
  { key: "studentName", column: "name", required: true, maxLength: 120 },
  { key: "registerNumber", column: "register_number", required: true, maxLength: 50 },
  { key: "age", column: "age", required: true },
  { key: "dateOfBirth", column: "date_of_birth", required: true },
  { key: "gender", column: "gender", required: true },
  { key: "email", column: "email", required: true, maxLength: 254 },
  { key: "phone", column: "phone", required: true, maxLength: 20 },
  { key: "department", column: "department", required: true, maxLength: 120 },
  { key: "yearOfStudy", column: "year_of_study", required: true },
  { key: "address", column: "address", required: true, maxLength: 250 },
  { key: "city", column: "city", required: true, maxLength: 100 },
  { key: "state", column: "state", required: true, maxLength: 100 },
  { key: "bloodGroup", column: "blood_group", required: false },
];

const genderValues = new Set(["Male", "Female", "Other"]);
const bloodGroupValues = new Set(["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+0-9() .-]{7,20}$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const selectColumns = fields
  .map(({ column, key }) => `${column} AS "${key}"`)
  .join(", ") + ', created_at AS "createdAt"';

function validateStudent(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Request body must be a JSON object." };
  }

  const student = {};
  const errors = [];

  for (const field of fields) {
    const value = body[field.key];
    if (value === undefined || value === null || value === "") {
      if (field.required) errors.push(`${field.key} is required.`);
      else student[field.key] = null;
      continue;
    }

    const numericField = field.key === "age" || field.key === "yearOfStudy";
    if (
      typeof value !== "string" &&
      !(numericField && typeof value === "number")
    ) {
      errors.push(`${field.key} has an invalid value type.`);
      continue;
    }

    if (typeof value === "string" && value.trim() === "") {
      if (field.required) errors.push(`${field.key} is required.`);
      else student[field.key] = null;
      continue;
    }

    const normalized = typeof value === "string" ? value.trim() : value;
    if (
      field.maxLength &&
      typeof normalized === "string" &&
      normalized.length > field.maxLength
    ) {
      errors.push(`${field.key} must be ${field.maxLength} characters or fewer.`);
      continue;
    }
    student[field.key] = normalized;
  }

  if (student.age !== undefined && (!Number.isInteger(Number(student.age)) || Number(student.age) < 1 || Number(student.age) > 120)) {
    errors.push("age must be a whole number between 1 and 120.");
  } else if (student.age !== undefined) {
    student.age = Number(student.age);
  }

  if (student.yearOfStudy !== undefined) {
    const year = Number(student.yearOfStudy);
    if (!Number.isInteger(year) || year < 1 || year > 5) {
      errors.push("yearOfStudy must be a whole number between 1 and 5.");
    } else {
      student.yearOfStudy = year;
    }
  }

  if (student.dateOfBirth !== undefined) {
    const date = new Date(`${student.dateOfBirth}T00:00:00.000Z`);
    if (
      typeof student.dateOfBirth !== "string" ||
      !datePattern.test(student.dateOfBirth) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== student.dateOfBirth ||
      date > new Date()
    ) {
      errors.push("dateOfBirth must be a valid date that is not in the future.");
    }
  }

  if (student.gender !== undefined && !genderValues.has(student.gender)) {
    errors.push("gender must be Male, Female, or Other.");
  }
  if (student.email !== undefined && !emailPattern.test(student.email)) {
    errors.push("email must be a valid email address.");
  }
  if (student.phone !== undefined && !phonePattern.test(student.phone)) {
    errors.push("phone must contain 7–20 valid phone characters.");
  }
  if (
    student.bloodGroup !== undefined &&
    student.bloodGroup !== null &&
    !bloodGroupValues.has(student.bloodGroup)
  ) {
    errors.push("bloodGroup must be a valid blood group.");
  }

  return errors.length > 0 ? { errors } : { student };
}

function getStudentId(value) {
  if (!/^[1-9]\d*$/.test(value)) return null;
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}

function respondWithValidation(res, validation) {
  if (validation.errors || validation.error) {
    res.status(400).json({
      error: "Validation failed.",
      details: validation.errors || [validation.error],
    });
    return false;
  }
  return true;
}

function studentValues(student) {
  return fields.map(({ key }) => student[key] ?? null);
}

async function createStudent(req, res, next) {
  const validation = validateStudent(req.body);
  if (!respondWithValidation(res, validation)) return;

  try {
    const placeholders = fields.map((_, index) => `$${index + 1}`).join(", ");
    const columns = fields.map(({ column }) => column).join(", ");
    const result = await query(
      `INSERT INTO students (${columns}) VALUES (${placeholders}) RETURNING id AS "studentId", ${selectColumns}`,
      studentValues(validation.student),
    );
    res.status(201).json({ student: result.rows[0] });
  } catch (error) {
    next(error);
  }
}

async function getStudents(_req, res, next) {
  try {
    const result = await query(
      `SELECT id AS "studentId", ${selectColumns} FROM students ORDER BY created_at DESC, id DESC`,
    );
    res.json({ students: result.rows });
  } catch (error) {
    next(error);
  }
}

async function getStudent(req, res, next) {
  const id = getStudentId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "Student ID must be a positive integer." });
    return;
  }

  try {
    const result = await query(
      `SELECT id AS "studentId", ${selectColumns} FROM students WHERE id = $1`,
      [id],
    );
    if (result.rowCount === 0) {
      res.status(404).json({ error: "Student not found." });
      return;
    }
    res.json({ student: result.rows[0] });
  } catch (error) {
    next(error);
  }
}

async function updateStudent(req, res, next) {
  const id = getStudentId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "Student ID must be a positive integer." });
    return;
  }

  const validation = validateStudent(req.body);
  if (!respondWithValidation(res, validation)) return;

  try {
    const assignments = fields
      .map(({ column }, index) => `${column} = $${index + 1}`)
      .join(", ");
    const values = [...studentValues(validation.student), id];
    const result = await query(
      `UPDATE students SET ${assignments} WHERE id = $${values.length} RETURNING id AS "studentId", ${selectColumns}`,
      values,
    );
    if (result.rowCount === 0) {
      res.status(404).json({ error: "Student not found." });
      return;
    }
    res.json({ student: result.rows[0] });
  } catch (error) {
    next(error);
  }
}

async function deleteStudent(req, res, next) {
  const id = getStudentId(req.params.id);
  if (id === null) {
    res.status(400).json({ error: "Student ID must be a positive integer." });
    return;
  }

  try {
    const result = await query(
      "DELETE FROM students WHERE id = $1 RETURNING id AS \"studentId\"",
      [id],
    );
    if (result.rowCount === 0) {
      res.status(404).json({ error: "Student not found." });
      return;
    }
    res.json({ message: "Student deleted.", studentId: result.rows[0].studentId });
  } catch (error) {
    next(error);
  }
}

module.exports = { createStudent, deleteStudent, getStudent, getStudents, updateStudent };

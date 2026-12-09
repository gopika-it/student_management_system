import { useEffect, useState } from "react";
import { RotateCcw, Save, UserRoundPlus } from "lucide-react";

const emptyForm = {
  studentName: "",
  registerNumber: "",
  age: "",
  dateOfBirth: "",
  gender: "",
  email: "",
  phone: "",
  department: "",
  yearOfStudy: "",
  address: "",
  city: "",
  state: "",
  bloodGroup: "",
};

function formValues(student) {
  if (!student) return emptyForm;
  return {
    studentName: student.studentName || "",
    registerNumber: student.registerNumber || "",
    age: student.age == null ? "" : String(student.age),
    dateOfBirth: student.dateOfBirth ? String(student.dateOfBirth).slice(0, 10) : "",
    gender: student.gender || "",
    email: student.email || "",
    phone: student.phone || "",
    department: student.department || "",
    yearOfStudy: student.yearOfStudy == null ? "" : String(student.yearOfStudy),
    address: student.address || "",
    city: student.city || "",
    state: student.state || "",
    bloodGroup: student.bloodGroup || "",
  };
}

function Field({ label, name, children, required = true, className = "" }) {
  return (
    <div className={`field ${className}`}>
      <label htmlFor={name}>
        {label}
        {required && <span className="required-mark"> *</span>}
      </label>
      {children}
    </div>
  );
}

function SectionHeading({ number, title, description, id }) {
  return (
    <div className="form-section-heading">
      <span className="section-number">{number}</span>
      <div>
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

function StudentForm({ student, onSubmit, onClear, notice, isSubmitting }) {
  const [form, setForm] = useState(() => formValues(student));

  useEffect(() => {
    setForm(formValues(student));
  }, [student]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(form);
  }

  function handleClear() {
    setForm(emptyForm);
    onClear();
  }

  return (
    <section className="panel form-panel" aria-labelledby="registration-title">
      <div className="panel-heading">
        <div>
          <div className="eyebrow">{student ? "UPDATE RECORD" : "NEW RECORD"}</div>
          <h2 id="registration-title">
            {student ? "Edit student details" : "Student information"}
          </h2>
          <p>Fields marked with an asterisk are required.</p>
        </div>
        <div className="heading-icon" aria-hidden="true">
          <UserRoundPlus size={21} strokeWidth={1.8} />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <section className="form-section" aria-labelledby="personal-heading">
          <SectionHeading
            number="01"
            title="Personal Information"
            description="Basic details used to identify the student."
            id="personal-heading"
          />
          <div className="form-grid">
            <Field label="Student ID" name="studentId" className="student-id-field" required={false}>
              <div
                aria-label={student ? `Student ID ${student.studentId}` : "Student ID generated automatically"}
                className="generated-id"
                id="studentId"
              >
                <span className="id-dot" />
                <span>{student ? `ID #${student.studentId}` : "Generated automatically"}</span>
                <span className="auto-tag">AUTO</span>
              </div>
            </Field>
            <Field label="Student name" name="studentName">
              <input
                autoComplete="name"
                id="studentName"
                maxLength={120}
                name="studentName"
                onChange={updateField}
                placeholder="e.g. Alex Morgan"
                required
                value={form.studentName}
              />
            </Field>
            <Field label="Register number" name="registerNumber">
              <input
                autoComplete="off"
                id="registerNumber"
                maxLength={50}
                name="registerNumber"
                onChange={updateField}
                placeholder="e.g. CS2026-0142"
                required
                value={form.registerNumber}
              />
            </Field>
            <Field label="Date of birth" name="dateOfBirth">
              <input
                id="dateOfBirth"
                max={new Date().toISOString().slice(0, 10)}
                name="dateOfBirth"
                onChange={updateField}
                required
                type="date"
                value={form.dateOfBirth}
              />
            </Field>
            <Field label="Age" name="age">
              <input
                id="age"
                max="120"
                min="1"
                name="age"
                onChange={updateField}
                placeholder="e.g. 19"
                required
                type="number"
                value={form.age}
              />
            </Field>
            <Field label="Gender" name="gender">
              <select id="gender" name="gender" onChange={updateField} required value={form.gender}>
                <option disabled value="">Select gender</option>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </Field>
          </div>
        </section>

        <section className="form-section" aria-labelledby="academic-heading">
          <SectionHeading
            number="02"
            title="Academic Information"
            description="The student's department and current year of study."
            id="academic-heading"
          />
          <div className="form-grid">
            <Field label="Department" name="department">
              <select
                id="department"
                name="department"
                onChange={updateField}
                required
                value={form.department}
              >
                <option disabled value="">Select department</option>
                <option>Computer Science</option>
                <option>Business Administration</option>
                <option>Engineering</option>
                <option>Arts &amp; Humanities</option>
                <option>Natural Sciences</option>
                <option>Health Sciences</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Year of study" name="yearOfStudy">
              <select
                id="yearOfStudy"
                name="yearOfStudy"
                onChange={updateField}
                required
                value={form.yearOfStudy}
              >
                <option disabled value="">Select year</option>
                <option value="1">Year 1</option>
                <option value="2">Year 2</option>
                <option value="3">Year 3</option>
                <option value="4">Year 4</option>
                <option value="5">Year 5</option>
              </select>
            </Field>
            <Field label="Blood group" name="bloodGroup" required={false}>
              <select
                id="bloodGroup"
                name="bloodGroup"
                onChange={updateField}
                value={form.bloodGroup}
              >
                <option value="">Select blood group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
              </select>
            </Field>
          </div>
        </section>

        <section className="form-section" aria-labelledby="contact-heading">
          <SectionHeading
            number="03"
            title="Contact Information"
            description="How to reach the student and where they live."
            id="contact-heading"
          />
          <div className="form-grid">
            <Field label="Email address" name="email">
              <input
                autoComplete="email"
                id="email"
                maxLength={254}
                name="email"
                onChange={updateField}
                placeholder="name@example.com"
                required
                type="email"
                value={form.email}
              />
            </Field>
            <Field label="Phone number" name="phone">
              <input
                autoComplete="tel"
                id="phone"
                maxLength={20}
                name="phone"
                onChange={updateField}
                pattern={"[+0-9\\(\\).\\- ]{7,20}"}
                placeholder="+1 (555) 000-0000"
                required
                title="Enter 7–20 characters using digits, spaces, +, -, or parentheses."
                type="tel"
                value={form.phone}
              />
            </Field>
            <Field label="Address" name="address" className="wide-field">
              <input
                autoComplete="street-address"
                id="address"
                maxLength={250}
                name="address"
                onChange={updateField}
                placeholder="Street address and apartment"
                required
                value={form.address}
              />
            </Field>
            <Field label="City" name="city">
              <input
                autoComplete="address-level2"
                id="city"
                maxLength={100}
                name="city"
                onChange={updateField}
                placeholder="City"
                required
                value={form.city}
              />
            </Field>
            <Field label="State / Province" name="state">
              <input
                autoComplete="address-level1"
                id="state"
                maxLength={100}
                name="state"
                onChange={updateField}
                placeholder="State or province"
                required
                value={form.state}
              />
            </Field>
          </div>
        </section>

        {notice && (
          <div
            className={`notice ${notice.type === "error" ? "notice-error" : ""}`}
            role={notice.type === "error" ? "alert" : "status"}
          >
            {notice.text}
          </div>
        )}

        <div className="form-actions">
          <button
            className="button button-secondary"
            disabled={isSubmitting}
            onClick={handleClear}
            type="button"
          >
            <RotateCcw size={16} />
            {student ? "Cancel editing" : "Cancel"}
          </button>
          <button className="button button-primary" disabled={isSubmitting} type="submit">
            {student ? <Save size={17} /> : <UserRoundPlus size={17} />}
            {isSubmitting
              ? "Saving..."
              : student
                ? "Save Changes"
                : "Register Student"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;

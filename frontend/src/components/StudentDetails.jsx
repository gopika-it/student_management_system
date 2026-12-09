import { ArrowLeft, Pencil, UserRound } from "lucide-react";

function Detail({ label, value }) {
  return (
    <div className="detail-item">
      <span>{label}</span>
      <strong>{value || "Not provided"}</strong>
    </div>
  );
}

function DetailSection({ title, children }) {
  return (
    <section className="detail-section">
      <h2>{title}</h2>
      <div className="detail-grid">{children}</div>
    </section>
  );
}

function StudentDetails({ student, onBack, onEdit }) {
  return (
    <div className="student-details">
      <section className="panel detail-profile">
        <div className="detail-identity">
          <span className="detail-avatar"><UserRound size={23} /></span>
          <div>
            <span className="eyebrow">STUDENT PROFILE · ID #{student.studentId}</span>
            <h2>{student.studentName}</h2>
            <p>{student.registerNumber}</p>
          </div>
        </div>
        <div className="detail-actions">
          <button className="button button-secondary" onClick={onBack} type="button">
            <ArrowLeft size={16} />
            Back
          </button>
          <button className="button button-primary" onClick={onEdit} type="button">
            <Pencil size={15} />
            Edit student
          </button>
        </div>
      </section>

      <section className="panel detail-card">
        <DetailSection title="Personal Information">
          <Detail label="Student name" value={student.studentName} />
          <Detail label="Register number" value={student.registerNumber} />
          <Detail label="Date of birth" value={student.dateOfBirth ? String(student.dateOfBirth).slice(0, 10) : ""} />
          <Detail label="Age" value={student.age} />
          <Detail label="Gender" value={student.gender} />
          <Detail label="Student ID" value={`#${student.studentId}`} />
        </DetailSection>
        <DetailSection title="Academic Information">
          <Detail label="Department" value={student.department} />
          <Detail label="Year of study" value={student.yearOfStudy ? `Year ${student.yearOfStudy}` : ""} />
          <Detail label="Blood group" value={student.bloodGroup} />
        </DetailSection>
        <DetailSection title="Contact Information">
          <Detail label="Email address" value={student.email} />
          <Detail label="Phone number" value={student.phone} />
          <Detail label="Address" value={student.address} />
          <Detail label="City" value={student.city} />
          <Detail label="State / Province" value={student.state} />
        </DetailSection>
      </section>
    </div>
  );
}

export default StudentDetails;

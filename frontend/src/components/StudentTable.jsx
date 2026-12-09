import { Eye, Pencil, Trash2, UsersRound } from "lucide-react";

function StudentTable({
  students,
  hasFilters,
  loading,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="table-scroll" aria-busy={loading}>
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>STUDENT</th>
            <th>REGISTER NUMBER</th>
            <th>AGE</th>
            <th>GENDER</th>
            <th>EMAIL</th>
            <th>PHONE</th>
            <th>DEPARTMENT</th>
            <th>YEAR</th>
            <th className="actions-heading">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {loading && students.length === 0 ? (
            <tr>
              <td className="empty-cell" colSpan="10">
                <div className="loading-state" role="status">
                  <span className="spinner" />
                  Loading student records...
                </div>
              </td>
            </tr>
          ) : students.length > 0 ? (
            students.map((student) => (
              <tr key={student.studentId}>
                <td>{student.studentId}</td>
                <td>
                  <div className="student-cell">
                    <span className="student-avatar">
                      {student.studentName.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="student-name">
                      <strong>{student.studentName}</strong>
                    </span>
                  </div>
                </td>
                <td>{student.registerNumber}</td>
                <td>{student.age}</td>
                <td>{student.gender}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.department}</td>
                <td>Year {student.yearOfStudy}</td>
                <td>
                  <div className="row-actions">
                    <button
                      aria-label={`View ${student.studentName}`}
                      className="icon-button view-action"
                      onClick={() => onView(student)}
                      type="button"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      aria-label={`Edit ${student.studentName}`}
                      className="icon-button"
                      onClick={() => onEdit(student)}
                      type="button"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      aria-label={`Delete ${student.studentName}`}
                      className="icon-button danger-action"
                      onClick={() => onDelete(student)}
                      type="button"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="empty-cell" colSpan="10">
                <div className="empty-state">
                  <div className="empty-icon">
                    <UsersRound size={23} />
                  </div>
                  <strong>{hasFilters ? "No matching students" : "No student records yet"}</strong>
                  <span>
                    {hasFilters
                      ? "Try another search or filter."
                      : "Add a student to create the first record in your directory."}
                  </span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;

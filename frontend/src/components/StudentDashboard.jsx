import { Building2, GraduationCap, UsersRound } from "lucide-react";

function StudentDashboard({ students }) {
  const departments = students.reduce((counts, student) => {
    counts.set(student.department, (counts.get(student.department) || 0) + 1);
    return counts;
  }, new Map());
  const years = [1, 2, 3, 4, 5].map((year) => ({
    year,
    count: students.filter((student) => Number(student.yearOfStudy) === year).length,
  }));
  const maxDepartmentCount = Math.max(1, ...departments.values());

  return (
    <section className="dashboard-grid" aria-label="Student dashboard">
      <article className="dashboard-card total-card">
        <div className="dashboard-card-heading">
          <span>Total students</span>
          <span className="dashboard-icon"><UsersRound size={17} /></span>
        </div>
        <strong className="total-value">{students.length}</strong>
        <span className="dashboard-caption">Registered in the student directory</span>
      </article>

      <article className="dashboard-card">
        <div className="dashboard-card-heading">
          <span>By department</span>
          <span className="dashboard-icon"><Building2 size={17} /></span>
        </div>
        {departments.size === 0 ? (
          <p className="dashboard-empty">Counts will appear as students are registered.</p>
        ) : (
          <div className="dashboard-count-list">
            {[...departments.entries()]
              .sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]))
              .map(([department, count]) => (
                <div className="dashboard-count-row" key={department}>
                  <span title={department}>{department}</span>
                  <div className="count-track">
                    <span style={{ width: `${(count / maxDepartmentCount) * 100}%` }} />
                  </div>
                  <strong>{count}</strong>
                </div>
              ))}
          </div>
        )}
      </article>

      <article className="dashboard-card">
        <div className="dashboard-card-heading">
          <span>By year of study</span>
          <span className="dashboard-icon"><GraduationCap size={18} /></span>
        </div>
        <div className="year-count-list">
          {years.map(({ year, count }) => (
            <div className="year-count" key={year}>
              <span>Year {year}</span>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </article>

      <article className="dashboard-card recent-card">
        <div className="dashboard-card-heading">
          <span>Recently registered</span>
          <span className="recent-label">LATEST</span>
        </div>
        {students.length === 0 ? (
          <p className="dashboard-empty">New registrations will appear here.</p>
        ) : (
          <div className="recent-list">
            {students.slice(0, 4).map((student) => (
              <div className="recent-student" key={student.studentId}>
                <span className="student-avatar">
                  {student.studentName.slice(0, 1).toUpperCase()}
                </span>
                <span className="recent-student-copy">
                  <strong>{student.studentName}</strong>
                  <small>{student.registerNumber}</small>
                </span>
                <time dateTime={student.createdAt}>
                  {student.createdAt
                    ? new Date(student.createdAt).toLocaleDateString()
                    : ""}
                </time>
              </div>
            ))}
          </div>
        )}
      </article>
    </section>
  );
}

export default StudentDashboard;

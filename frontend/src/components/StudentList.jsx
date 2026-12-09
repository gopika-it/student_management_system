import { RefreshCw, Search, UsersRound } from "lucide-react";
import StudentTable from "./StudentTable.jsx";

function StudentList({
  students,
  totalCount,
  searchTerm,
  onSearchChange,
  departments,
  departmentFilter,
  onDepartmentChange,
  yearFilter,
  onYearChange,
  onRefresh,
  loading,
  error,
  notice,
  onEdit,
  onView,
  onDelete,
}) {
  const hasFilters = Boolean(searchTerm || departmentFilter || yearFilter);

  return (
    <section className="panel list-panel" aria-labelledby="students-title">
      <div className="list-heading">
        <div className="panel-heading list-title">
          <div>
            <div className="eyebrow">DIRECTORY</div>
            <h2 id="students-title">All students</h2>
            <p>Search, filter and manage your campus directory.</p>
          </div>
          <div className="student-count">
            <UsersRound size={15} />
            <span>{totalCount} students</span>
          </div>
        </div>
        <div className="list-tools">
          <label className="search-box">
            <Search size={17} aria-hidden="true" />
            <input
              aria-label="Search by student name or register number"
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search name or register no."
              value={searchTerm}
            />
          </label>
          <select
            aria-label="Filter by department"
            className="filter-select"
            onChange={(event) => onDepartmentChange(event.target.value)}
            value={departmentFilter}
          >
            <option value="">All departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>{department}</option>
            ))}
          </select>
          <select
            aria-label="Filter by year of study"
            className="filter-select year-filter"
            onChange={(event) => onYearChange(event.target.value)}
            value={yearFilter}
          >
            <option value="">All years</option>
            {[1, 2, 3, 4, 5].map((year) => (
              <option key={year} value={year}>Year {year}</option>
            ))}
          </select>
          <button
            aria-label="Refresh student list"
            className="button button-secondary refresh-button"
            disabled={loading}
            onClick={onRefresh}
            type="button"
          >
            <RefreshCw className={loading ? "refreshing-icon" : ""} size={15} />
            Refresh
          </button>
        </div>
      </div>
      {error && <div className="list-alert list-alert-error" role="alert">{error}</div>}
      {notice && (
        <div
          className={`list-alert ${notice.type === "error" ? "list-alert-error" : ""}`}
          role={notice.type === "error" ? "alert" : "status"}
        >
          {notice.text}
        </div>
      )}
      <StudentTable
        loading={loading}
        hasFilters={hasFilters}
        onDelete={onDelete}
        onEdit={onEdit}
        onView={onView}
        students={students}
      />
      <div className="table-footer">
        Showing <strong>{students.length}</strong> of <strong>{totalCount}</strong> student records
      </div>
    </section>
  );
}

export default StudentList;

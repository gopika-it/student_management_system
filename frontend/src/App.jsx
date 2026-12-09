import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  GraduationCap,
  LayoutDashboard,
  Settings2,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import {
  createStudent,
  deleteStudent,
  getStudent,
  getStudents,
  updateStudent,
} from "./api/students.js";
import StudentDashboard from "./components/StudentDashboard.jsx";
import StudentDetails from "./components/StudentDetails.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

function routeFromPath(pathname) {
  if (pathname === "/" || pathname === "/dashboard") {
    return { page: "dashboard" };
  }
  if (pathname === "/students") return { page: "students" };
  if (pathname === "/students/new") return { page: "new" };

  const studentRoute = pathname.match(/^\/students\/([^/]+)(?:\/(edit))?\/?$/);
  if (studentRoute) {
    return {
      page: studentRoute[2] ? "edit" : "details",
      studentId: decodeURIComponent(studentRoute[1]),
    };
  }
  return { page: "dashboard" };
}

function App() {
  const [route, setRoute] = useState(() => routeFromPath(window.location.pathname));
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewedStudent, setViewedStudent] = useState(null);
  const [detailError, setDetailError] = useState("");
  const [formNotice, setFormNotice] = useState(null);
  const [listNotice, setListNotice] = useState(null);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useCallback((path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setRoute(routeFromPath(path));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    function handlePopState() {
      setRoute(routeFromPath(window.location.pathname));
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      setStudents(await getStudents());
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  useEffect(() => {
    let active = true;
    setDetailError("");
    setEditingStudent(null);
    setViewedStudent(null);

    if (route.page === "edit" || route.page === "details") {
      getStudent(route.studentId)
        .then((student) => {
          if (!active) return;
          if (route.page === "edit") setEditingStudent(student);
          else setViewedStudent(student);
        })
        .catch((error) => {
          if (active) setDetailError(error.message);
        });
    }
    return () => {
      active = false;
    };
  }, [route.page, route.studentId]);

  const filteredStudents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return students.filter(
      (student) =>
        (!query ||
          student.studentName.toLowerCase().includes(query) ||
          student.registerNumber.toLowerCase().includes(query)) &&
        (!departmentFilter || student.department === departmentFilter) &&
        (!yearFilter || Number(student.yearOfStudy) === Number(yearFilter)),
    );
  }, [departmentFilter, searchTerm, students, yearFilter]);

  const departments = useMemo(
    () => [...new Set(students.map((student) => student.department))].sort(),
    [students],
  );

  function openNewStudent() {
    setFormNotice(null);
    setListNotice(null);
    setEditingStudent(null);
    navigate("/students/new");
  }

  async function handleSubmit(student) {
    setSubmitting(true);
    setFormNotice(null);
    setListNotice(null);
    try {
      if (route.page === "edit" && editingStudent) {
        await updateStudent(editingStudent.studentId, student);
        await loadStudents();
        setEditingStudent(null);
        setListNotice({ type: "success", text: "Student details updated successfully." });
      } else {
        await createStudent(student);
        await loadStudents();
        setSearchTerm("");
        setDepartmentFilter("");
        setYearFilter("");
        setListNotice({ type: "success", text: "Student registered successfully." });
      }
      navigate("/students");
      return true;
    } catch (error) {
      setFormNotice({ type: "error", text: error.message });
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  function handleClear() {
    setEditingStudent(null);
    setFormNotice(null);
    navigate("/students");
  }

  function handleEdit(student) {
    setListNotice(null);
    setFormNotice(null);
    navigate(`/students/${encodeURIComponent(student.studentId)}/edit`);
  }

  function handleView(student) {
    setListNotice(null);
    navigate(`/students/${encodeURIComponent(student.studentId)}`);
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(
      `Permanently delete ${student.studentName} (register no. ${student.registerNumber})?`,
    );
    if (!confirmed) return;

    setListNotice(null);
    try {
      await deleteStudent(student.studentId);
      await loadStudents();
      setListNotice({ type: "success", text: `${student.studentName} was permanently deleted.` });
      if (route.page === "details") navigate("/students");
    } catch (error) {
      setListNotice({ type: "error", text: error.message });
    }
  }

  const isStudentsSection = ["students", "new", "edit", "details"].includes(route.page);
  const pageName = {
    dashboard: "Dashboard",
    students: "Students",
    new: "New student",
    edit: "Edit student",
    details: "Student details",
  }[route.page];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a
          className="brand"
          href="/dashboard"
          onClick={(event) => {
            event.preventDefault();
            navigate("/dashboard");
          }}
          aria-label="CampusDesk dashboard"
        >
          <span className="brand-mark">
            <GraduationCap size={23} strokeWidth={2} />
          </span>
          <span className="brand-copy">
            <strong>CampusDesk</strong>
            <small>STUDENT PORTAL</small>
          </span>
        </a>
        <div className="nav-label">WORKSPACE</div>
        <nav aria-label="Main navigation">
          <a
            className={`nav-item ${route.page === "dashboard" ? "active" : ""}`}
            href="/dashboard"
            aria-current={route.page === "dashboard" ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              navigate("/dashboard");
            }}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </a>
          <a
            className={`nav-item ${isStudentsSection ? "active" : ""}`}
            href="/students"
            aria-current={isStudentsSection ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              navigate("/students");
            }}
          >
            <UsersRound size={18} />
            Students
          </a>
        </nav>
        <div className="sidebar-bottom">
          <div className="secure-card">
            <span className="secure-icon"><ShieldCheck size={17} /></span>
            <div>
              <strong>Secure workspace</strong>
              <span>Student data stays protected</span>
            </div>
          </div>
          <button className="profile-button" type="button">
            <span className="profile-avatar">AD</span>
            <span className="profile-copy">
              <strong>Administrator</strong>
              <small>Campus admin</small>
            </span>
            <Settings2 className="profile-settings" size={17} />
          </button>
        </div>
      </aside>

      <main className="main-content" id="top">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span>/</span> <strong>{pageName}</strong>
          </div>
          <div className="topbar-right">
            <span className="environment-badge"><span /> Admin workspace</span>
            <span className="topbar-avatar">AD</span>
          </div>
        </header>

        <div className="page-content">
          {route.page === "dashboard" && (
            <>
              <section className="welcome-panel">
                <div>
                  <div className="page-kicker">CAMPUS ADMINISTRATION</div>
                  <h1>Welcome back, Administrator</h1>
                  <p>Your student community, all in one place.</p>
                </div>
                <div className="welcome-actions">
                  <button className="button button-primary" onClick={openNewStudent} type="button">
                    <span className="button-plus">+</span>
                    New Student
                  </button>
                  <button
                    className="button button-secondary"
                    onClick={() => navigate("/students")}
                    type="button"
                  >
                    View all students
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </section>
              {loadError && <div className="list-alert list-alert-error" role="alert">{loadError}</div>}
              <StudentDashboard students={students} />
            </>
          )}

          {route.page === "students" && (
            <>
              <div className="page-title-row">
                <div>
                  <div className="page-kicker">CAMPUS DIRECTORY</div>
                  <h1>Student Directory</h1>
                  <p>Manage and organise student records.</p>
                </div>
                <button className="button button-primary" onClick={openNewStudent} type="button">
                  <span className="button-plus">+</span>
                  Add Student
                </button>
              </div>
              <StudentList
                departmentFilter={departmentFilter}
                departments={departments}
                error={loadError}
                loading={loading}
                onDelete={handleDelete}
                onDepartmentChange={setDepartmentFilter}
                onEdit={handleEdit}
                onRefresh={loadStudents}
                onSearchChange={setSearchTerm}
                onView={handleView}
                onYearChange={setYearFilter}
                notice={listNotice}
                searchTerm={searchTerm}
                students={filteredStudents}
                totalCount={students.length}
                yearFilter={yearFilter}
              />
              <footer className="page-footer">
                <span>CampusDesk <span className="footer-dot">·</span> Student administration</span>
                <span>Live PostgreSQL directory</span>
              </footer>
            </>
          )}

          {(route.page === "new" || route.page === "edit") && (
            <>
              <div className="page-title-row form-page-title">
                <div>
                  <div className="page-kicker">STUDENT RECORDS</div>
                  <h1>{route.page === "edit" ? "Edit Student Details" : "Register a New Student"}</h1>
                  <p>
                    {route.page === "edit"
                      ? "Update the student's information and save your changes."
                      : "Add a new student to your campus directory."}
                  </p>
                </div>
              </div>
              {detailError && <div className="list-alert list-alert-error" role="alert">{detailError}</div>}
              {route.page === "edit" && !editingStudent && !detailError ? (
                <div className="panel route-loading" role="status">Loading student details...</div>
              ) : (
                <StudentForm
                  isSubmitting={submitting}
                  onClear={handleClear}
                  onSubmit={handleSubmit}
                  notice={formNotice}
                  student={route.page === "edit" ? editingStudent : null}
                />
              )}
            </>
          )}

          {route.page === "details" && (
            <>
              <div className="page-title-row">
                <div>
                  <div className="page-kicker">CAMPUS DIRECTORY</div>
                  <h1>Student Details</h1>
                  <p>Personal, academic and contact information.</p>
                </div>
                <button
                  className="button button-secondary"
                  onClick={() => navigate("/students")}
                  type="button"
                >
                  Back to students
                </button>
              </div>
              {detailError && <div className="list-alert list-alert-error" role="alert">{detailError}</div>}
              {!viewedStudent && !detailError ? (
                <div className="panel route-loading" role="status">Loading student details...</div>
              ) : viewedStudent ? (
                <StudentDetails
                  onEdit={() => handleEdit(viewedStudent)}
                  onBack={() => navigate("/students")}
                  student={viewedStudent}
                />
              ) : null}
            </>
          )}

          <footer className="page-footer">
            <span>CampusDesk <span className="footer-dot">·</span> Student administration</span>
            <span>Live PostgreSQL directory</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;


import React, { useEffect, useState } from "react";
import { useStudentStore } from "./useStudentStore";
import { useNavigate } from "react-router-dom";

export default function StudentsApp() {
  const navigate = useNavigate();

  const { students, getRecords, deleteRecord, signOut } =
    useStudentStore();

  const [search, setSearch] = useState("");

  useEffect(() => {
    getRecords();
  }, [getRecords]);

  async function logout() {
    await signOut();
    navigate("/");
  }

  const filteredStudents = students.filter((student) =>
    [student.roll_number, student.name, student.section, student.marks]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="students-page">
      <nav className="students-nav">
        <div>LOGO</div>
        <button onClick={logout}>Logout</button>
      </nav>

      <main className="students-content">
        <div className="students-toolbar">
          <h3>Student Examination Results</h3>

          <input
            type="text"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button
            className="add-record-btn"
            onClick={() => navigate("/add")}
          >
            Add<br />Record
          </button>
        </div>

        <table className="students-table">
          <thead>
            <tr>
              <th>Section</th>
              <th>ID</th>
              <th>Name</th>
              <th>Marks</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="5">
                  {students.length === 0
                    ? "No student records found."
                    : "No matching students found."}
                </td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.section}</td>
                  <td>{student.roll_number}</td>
                  <td>{student.name}</td>
                  <td>{student.marks}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => navigate(`/update/${student.id}`)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteRecord(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
}


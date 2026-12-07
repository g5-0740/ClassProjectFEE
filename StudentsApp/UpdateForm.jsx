
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export function UpdateForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { students, updateRecord, isLoading } = useStudentStore();

  const [formData, setFormData] = useState({
    roll_number: "",
    name: "",
    section: "",
    marks: "",
  });

  useEffect(() => {
    const currentStudent = students.find(
      (student) => String(student.id) === String(id)
    );

    if (currentStudent) {
      setFormData({
        roll_number: currentStudent.roll_number,
        name: currentStudent.name,
        section: currentStudent.section,
        marks: currentStudent.marks,
      });
    }
  }, [id, students]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateRecord(id, {
        ...formData,
        marks: Number(formData.marks),
      });
      navigate("/students");
    } catch (error) {
      console.error("Unable to update student:", error);
    }
  };

  return (
    <div className="student-form-page">
      <h2>Update Student Record</h2>

      <form onSubmit={handleSubmit} className="student-form-card">
        <div>
          <label>Roll Number</label>
          <input
            name="roll_number"
            value={formData.roll_number}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Section</label>
          <input
            name="section"
            value={formData.section}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Marks</label>
          <input
            type="number"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <div className="student-form-buttons">
          <button
            type="button"
            className="form-cancel-btn"
            onClick={() => navigate("/students")}
          >
            Cancel
          </button>

          <button type="submit" className="form-submit-btn" disabled={isLoading}>
            {isLoading ? "Updating..." : "Update Record"}
          </button>
        </div>
      </form>
    </div>
  );
}


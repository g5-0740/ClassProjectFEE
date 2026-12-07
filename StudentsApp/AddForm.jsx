
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export function AddForm() {
  const navigate = useNavigate();
  const { addRecord, isLoading } = useStudentStore();

  const [formData, setFormData] = useState({
    roll_number: "",
    section: "",
    name: "",
    marks: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const studentData = {
      ...formData,
      marks: Number(formData.marks),
    };

    try {
      await addRecord(studentData);
      navigate("/students");
    } catch (error) {
      console.error("Unable to add student:", error);
    }
  };

  return (
    <div className="hf fyc p3 bg71">
      <h2>Add Student Record</h2>

      <form
        onSubmit={handleSubmit}
        className="fy bg70 p3 br2"
        style={{ width: "300px", maxWidth: "100%" }}
      >
        <div>
          <label>Roll Number</label>
          <input
            type="text"
            placeholder="Enter roll number"
            name="roll_number"
            value={formData.roll_number}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Section</label>
          <input
            type="text"
            placeholder="Enter section"
            name="section"
            value={formData.section}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter student name"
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
            placeholder="Enter marks"
            name="marks"
            value={formData.marks}
            onChange={handleChange}
            min="0"
            required
          />
        </div>

        <div className="fx jsb mt2">
          <button
            type="button"
            className="bg31"
            onClick={() => navigate("/students")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg50"
            disabled={isLoading}
          >
            {isLoading ? "Adding..." : "Add Student"}
          </button>
        </div>
      </form>
    </div>
  );
}


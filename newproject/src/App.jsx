import { useState } from "react";
import "./App.css";   // link CSS file

export default function App() {
  const [course, setCourse] = useState("");
  const [courses, setCourses] = useState([]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (course.trim() === "") return;

    setCourses([...courses, course]);
    setCourse("");
  };

  return (
    <div className="container">
      <h1>Course Registration</h1>

      <form onSubmit={handleAdd} className="form">
        <input
          type="text"
          placeholder="Enter course name"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="input"
        />
        <button className="btn">Register</button>
      </form>

      <h2>Registered Courses</h2>
      <ul className="course-list">
        {courses.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

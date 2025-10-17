import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import StudentForm from "./StudentForm";

function App() {
  return (
    <Router>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Student Portal</h1>
        <nav>
          <Link to="/studentform" className="text-blue-500 underline">
            Go to Student Form
          </Link>
        </nav>

        <Routes>
          <Route path="/studentform" element={<StudentForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
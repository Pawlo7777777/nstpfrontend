import React, { useState, useEffect } from "react";
import axios from "axios";

const StudentTable = ({ students, selectedStudents, handleSelectStudent, handleSelectAll }) => (
  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 mb-4 min-w-full">
      <thead>
        <tr className="bg-gray-200">
          <th className="border p-2">
            <input
              type="checkbox"
              onChange={handleSelectAll}
              checked={selectedStudents.length === students.length && students.length > 0}
            />
          </th>
          <th className="border p-2">Student Name</th>
          <th className="border p-2 hidden sm:table-cell">Student Course</th>
          <th className="border p-2 hidden md:table-cell">School Year</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id || "unknown"} className="text-center">
            <td className="border p-2">
              <input
                type="checkbox"
                checked={student.id && selectedStudents.includes(student.id)}
                onChange={() => handleSelectStudent(student.id)}
              />
            </td>
            <td className="border p-2">{student.name || "Unknown"}</td>
            <td className="border p-2 hidden sm:table-cell">{student.course || "Unknown"}</td>
            <td className="border p-2 hidden md:table-cell">{student.school_year || "N/A"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const StudentCards = ({ students, selectedStudents, handleSelectStudent }) => (
  <div className="space-y-4 mb-4">
    {students.map((student) => (
      <div key={student.id || "unknown"} className="border rounded-lg p-4 bg-gray-50">
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold">{student.name || "Unknown"}</span>
          <input
            type="checkbox"
            className="h-5 w-5"
            checked={student.id && selectedStudents.includes(student.id)}
            onChange={() => handleSelectStudent(student.id)}
          />
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="font-semibold">Course:</span> {student.course || "Unknown"}
          </div>
          <div>
            <span className="font-semibold">School Year:</span> {student.school_year || "N/A"}
          </div>
        </div>
      </div>
    ))}
  </div>
);

const AddCwts = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState("table");

  useEffect(() => {
    fetchRotcStudents();

    const handleResize = () => {
      setViewMode(window.innerWidth < 640 ? "card" : "table");
    };

    handleResize();

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchRotcStudents = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("Fetching CWTS students...");
      const response = await axios.get("http://localhost/apiiii/addcwts.php");
      console.log("Response received:", response);

      if (response.data && response.data.success) {
        if (Array.isArray(response.data.students)) {
          setStudents(response.data.students);
          console.log("Fetched students:", response.data.students);
        } else {
          setError("Invalid student data format received");
          console.error("Invalid student data:", response.data);
        }
      } else {
        const errorMsg =
          response.data && response.data.message
            ? response.data.message
            : "Unknown error fetching students";
        setError(errorMsg);
        console.error("API error:", errorMsg);
      }
    } catch (error) {
      setError(`Failed to fetch students: ${error.message}`);
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectStudent = (id) => {
    if (!id) {
      console.error("Invalid student ID:", id);
      return;
    }

    setSelectedStudents((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((studentId) => studentId !== id)
        : [...prevSelected, id]
    );
  };

  const handleSelectAll = () => {
    if (students.length === 0) return;

    if (selectedStudents.length === students.length) {
      setSelectedStudents([]);
    } else {
      const validStudentIds = students
        .filter((student) => student && student.id)
        .map((student) => student.id);
      setSelectedStudents(validStudentIds);
    }
  };

  const handleSubmit = async () => {
    if (selectedStudents.length === 0) {
      setMessage("Please select at least one student");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      console.log("Sending data:", {
        action: "addStudents",
        studentIds: selectedStudents,
      });

      const response = await axios.post("http://localhost/apiiii/addcwts.php", {
        action: "addStudents",
        studentIds: selectedStudents,
      });

      console.log("Response:", response.data);

      if (response.data && response.data.success) {
        setMessage(
          `Success! ${response.data.affected} students added to CWTS Students`
        );

        const remainingStudents = students.filter(
          (student) => !selectedStudents.includes(student.id)
        );
        setStudents(remainingStudents);
        setSelectedStudents([]);
      } else {
        const errorMsg =
          response.data && response.data.message
            ? response.data.message
            : "Unknown error adding students";
        setError(errorMsg);
      }
    } catch (error) {
      setError(`Failed to add students: ${error.message}`);
      console.error("Submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === "table" ? "card" : "table");
  };

  return (
    <div className="p-4 sm:p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-xl sm:text-2xl font-bold mb-4">CWTS Students</h2>

      {message && (
        <div className="mb-4 p-3 bg-blue-100 text-blue-800 rounded">
          {message}
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">
          Error: {error}
        </div>
      )}

      <div className="flex justify-end mb-4">
        <button
          onClick={toggleViewMode}
          className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-100"
        >
          Switch to {viewMode === "table" ? "Card" : "Table"} View
        </button>
      </div>

      {loading ? (
        <div className="p-4 text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-2">Loading students...</p>
        </div>
      ) : (
        <>
          {students && students.length > 0 ? (
            <>
              <div className="hidden sm:block">
                {viewMode === "table" && (
                  <StudentTable
                    students={students}
                    selectedStudents={selectedStudents}
                    handleSelectStudent={handleSelectStudent}
                    handleSelectAll={handleSelectAll}
                  />
                )}
                {viewMode === "card" && (
                  <StudentCards
                    students={students}
                    selectedStudents={selectedStudents}
                    handleSelectStudent={handleSelectStudent}
                  />
                )}
              </div>
              <div className="sm:hidden">
                <StudentCards
                  students={students}
                  selectedStudents={selectedStudents}
                  handleSelectStudent={handleSelectStudent}
                />
              </div>
            </>
          ) : (
            <p className="p-4">No CWTS students found.</p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4 gap-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-all"
              disabled={selectedStudents.length === 0 || loading}
            >
              {loading ? "Processing..." : "Add to CWTS Students"}
            </button>

            <div className="space-y-1 sm:text-right">
              <p className="text-base sm:text-lg">
                <span className="font-semibold">Selected:</span> {selectedStudents.length} / {students.length}
              </p>
              <p className="text-base sm:text-lg">
                <span className="font-semibold">Total Students:</span> {students.length}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AddCwts;

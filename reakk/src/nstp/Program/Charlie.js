import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import axios from "axios";

const Charlie = ({ selectedUnit }) => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStudents, setSelectedStudents] = useState([]);

  useEffect(() => {
    fetchCharlieStudents();
  }, []);

  const fetchCharlieStudents = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("Fetching Charlie company students...");
      const response = await axios.get(
        "http://localhost/apiiii/companies/charlie.php"
      );
      console.log("Response received:", response);

      if (response.data && response.data.success) {
        if (Array.isArray(response.data.students)) {
          setStudents(
            response.data.students.map((student) => ({
              id: student.id,
              name: student.name,
              course: student.course,
              status: capitalizeFirstLetter(student.status) || "Not Recorded", // Capitalize the first letter
            }))
          );
          console.log("Fetched Charlie students:", response.data.students);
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

  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (string) => {
    if (!string) return string;
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  // Function to toggle student selection
  const handleCheckboxChange = (id) => {
    setSelectedStudents((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((studentId) => studentId !== id)
        : [...prevSelected, id]
    );
  };

  // Function to delete selected students
  const handleDeleteSelected = async () => {
    if (selectedStudents.length === 0) {
      alert("No students selected for deletion.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${selectedStudents.length} student(s)?`
    );

    if (confirmDelete) {
      try {
        console.log('Deleting student IDs:', selectedStudents);

        const response = await axios.delete(
          "http://localhost/apiiii/companies/charlie.php",
          {
            data: { studentIds: selectedStudents },
          }
        );

        if (response.data && response.data.success) {
          console.log('Deletion successful:', response.data.affected);
          setSelectedStudents([]);
          alert('Students deleted successfully');

          // Refresh data from the server
          fetchCharlieStudents();
        } else {
          console.error('Error deleting students:', response.data.message);
        }
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  // Function to generate PDF
  const handleGeneratePDF = () => {
    const doc = new jsPDF();
    doc.text(`${selectedUnit || "Charlie"} Attendance`, 20, 10);
    doc.text(currentDate, 20, 20);

    const tableData = students.map((student) => [
      student.name,
      student.course,
      student.status,
    ]);

    autoTable(doc, {
      head: [["Student Name", "Course", "Status"]],
      body: tableData,
      startY: 30,
    });

    doc.save(`${selectedUnit || "Charlie"}_Attendance.pdf`);
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold">
        {selectedUnit || "Charlie"} Attendance
      </h2>
      <p className="text-lg text-gray-600 mt-2">{currentDate}</p>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">
          Error: {error}
        </div>
      )}

      <div className="mt-6">
        {loading ? (
          <p className="text-center">Loading students...</p>
        ) : students.length > 0 ? (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-4 py-2">Selected</th>
                <th className="border border-gray-300 px-4 py-2">
                  Student Name
                </th>
                <th className="border border-gray-300 px-4 py-2">Course</th>
                <th className="border border-gray-300 px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="text-center">
                  <td className="border border-gray-300 px-4 py-2">
                    <input
                      type="checkbox"
                      checked={selectedStudents.includes(student.id)}
                      onChange={() => handleCheckboxChange(student.id)}
                    />
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {student.name}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {student.course}
                  </td>
                  <td
                    className={`border border-gray-300 px-4 py-2 ${
                      student.status === "Present"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {student.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center">No students found in Charlie company.</p>
        )}
      </div>

      <div className="mt-6">
        <button
          onClick={handleGeneratePDF}
          className="bg-blue-500 text-white px-4 py-2 rounded-md mr-4"
          disabled={loading || students.length === 0}
        >
          Generate PDF
        </button>

        <button
          onClick={handleDeleteSelected}
          className="bg-red-600 text-white px-4 py-2 rounded-md"
          disabled={loading || selectedStudents.length === 0}
        >
          Delete Selected Students
        </button>
      </div>
    </div>
  );
};

export default Charlie;

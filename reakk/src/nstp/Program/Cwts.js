import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Cwts = ({ selectedUnit }) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const [students, setStudents] = useState([]);
  const [selectedStudents, setSelectedStudents] = useState([]);

  useEffect(() => {
    fetch('http://localhost/apiiii/companies/cwts.php')
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          setStudents(data.students);
        } else {
          console.error('Error fetching students:', data.message);
        }
      })
      .catch(error => console.error('Error:', error));
  }, []);

  const handleCheckboxChange = (id) => {
    setSelectedStudents((prevSelected) =>
      prevSelected.includes(id)
        ? prevSelected.filter((studentId) => studentId !== id)
        : [...prevSelected, id]
    );
  };

  const handleDeleteSelected = () => {
    if (selectedStudents.length === 0) {
        alert("No students selected for deletion.");
        return;
    }

    const confirmDelete = window.confirm(
        `Are you sure you want to delete ${selectedStudents.length} student(s)?`
    );

    if (confirmDelete) {
        console.log('Deleting student IDs:', selectedStudents);

        fetch('http://localhost/apiiii/companies/cwts.php', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ studentIds: selectedStudents }),
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    console.log('Deletion successful:', data.affected);
                    setSelectedStudents([]);
                    alert('Students deleted successfully');

                    // Refresh data from the server
                    fetch('http://localhost/apiiii/companies/cwts.php')
                        .then(response => response.json())
                        .then(data => {
                            if (data.success) {
                                console.log('Updated students list:', data.students);
                                setStudents(data.students);
                            } else {
                                console.error('Error fetching students:', data.message);
                            }
                        })
                        .catch(error => console.error('Error:', error));
                } else {
                    console.error('Error deleting students:', data.message);
                }
            })
            .catch(error => console.error('Error:', error));
    }
};

  const handleGeneratePDF = () => {
    const doc = new jsPDF();
    doc.text(`CWTS Attendance`, 20, 10);
    doc.text(currentDate, 20, 20);

    const tableData = students.map((student) => [
      student.name,
      student.course,
      capitalizeFirstLetter(student.status),
    ]);

    autoTable(doc, {
      head: [['Student Name', 'Course', 'Status']],
      body: tableData,
      startY: 30,
    });

    doc.save(`CWTS_Attendance.pdf`);
  };

  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (string) => {
    if (!string) return string;
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-bold">{selectedUnit} Attendance</h2>
      <p className="text-lg text-gray-600 mt-2">{currentDate}</p>

      <div className="mt-6">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 px-4 py-2">Selected</th>
              <th className="border border-gray-300 px-4 py-2">Student Name</th>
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
                <td className="border border-gray-300 px-4 py-2">{student.name}</td>
                <td className="border border-gray-300 px-4 py-2">{student.course}</td>
                <td className={`border border-gray-300 px-4 py-2 ${student.status.toLowerCase() === 'present' ? 'text-green-500' : 'text-red-500'}`}>
                  {capitalizeFirstLetter(student.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <button
          onClick={handleGeneratePDF}
          className="bg-blue-500 text-white px-4 py-2 rounded-md mr-4"
        >
          Generate PDF
        </button>

        <button
          onClick={handleDeleteSelected}
          className="bg-red-600 text-white px-4 py-2 rounded-md"
        >
          Delete Selected Students
        </button>
      </div>
    </div>
  );
};

export default Cwts;

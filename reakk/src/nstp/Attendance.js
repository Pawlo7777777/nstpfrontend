import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const Attendance = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [studentInfo, setStudentInfo] = useState({
    id: "",
    name: "",
    course: "",
    year: "",
    section: "",
    nstpType: "",
    attendanceRate: 0,
    presentSessions: 0,
    lateSessions: 0,
    absentSessions: 0,
  });

  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [currentSession, setCurrentSession] = useState({
    id: null,
    date: "",
    topic: "",
    location: "",
    startTime: "",
    endTime: "",
    status: null,
  });

  const [attendanceAction, setAttendanceAction] = useState({
    timeIn: null,
    timeOut: null,
    checkInDisabled: false,
    checkOutDisabled: true,
  });

  const [showQrScanner, setShowQrScanner] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect to fetch student info on mount
useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    setError("User not logged in");
    setLoading(false);
    return;
  }

  // Use email if available, otherwise use id
  // Convert to string to ensure it works with .includes()
  const identifier = user.email || user.id;
  
  if (identifier) {
    fetchStudentInfo(identifier);
  } else {
    setError("No valid user identifier found");
    setLoading(false);
  }
}, []);

const fetchStudentInfo = async (identifier) => {
  try {
    setLoading(true);
    
    // Ensure identifier is a string and handle different cases
    const identifierStr = String(identifier);
    
    // Check if identifier is an email (contains @) or an ID (numeric)
    const isEmail = identifierStr.includes("@");
    
    const payload = {
      action: "get_student_info",
      ...(isEmail
        ? { email: identifierStr }
        : { student_id: identifierStr }),
    };

    console.log("Fetching student info with payload:", payload); // Debug log

    const response = await fetch(
      "http://localhost/apiiii/attendanceStudent.php",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      }
    );

    const data = await response.json();
    console.log("Student Info Response:", data);

    if (data.success) {
      setStudentInfo(data.student);
      console.log("Student Info Set:", data.student);
      console.log("Absent Sessions:", data.student.absentSessions);
      fetchAttendanceHistory(data.student.id);
      fetchCurrentSession(data.student.id);
    } else {
      setError(data.error || "Failed to fetch student information");
    }
  } catch (error) {
    console.error("Fetch error:", error);
    setError("Network error: " + error.message);
  } finally {
    setLoading(false);
  }
};

  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      try {
        const response = await fetch("http://localhost/apiiii/logout.php", {
          method: "POST",
          credentials: "include",
        });

        if (response.ok) {
          localStorage.removeItem("user");
          navigate("/login");
        } else {
          console.error("Logout failed on the server");
        }
      } catch (error) {
        console.error("Error during logout:", error);
      }
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const fetchAttendanceHistory = async (studentId) => {
    try {
      const response = await fetch(
        "http://localhost/apiiii/attendanceStudent.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            action: "get_attendance_history",
            student_id: studentId,
          }),
        }
      );

      const data = await response.json();
      console.log("Fetched Attendance History:", data); // Log the fetched data

      if (data.success) {
        console.log("Attendance History Data:", data.attendanceHistory); // Log the attendance history data
        setAttendanceHistory(data.attendanceHistory);
      } else {
        console.error("Failed to fetch attendance history:", data.error);
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };

  const fetchCurrentSession = async (studentId) => {
    try {
      const response = await fetch(
        "http://localhost/apiiii/attendanceStudent.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            action: "get_current_session",
            student_id: studentId,
          }),
        }
      );

      const data = await response.json();
      console.log("Current Session Response:", data);

      if (data.success) {
        setCurrentSession(data.currentSession);
        setAttendanceAction(data.attendanceAction);
      } else {
        console.log("No session scheduled for today");
        setCurrentSession({
          id: null,
          date: new Date().toISOString().split("T")[0],
          topic: "No Session Scheduled",
          location: "N/A",
          startTime: "N/A",
          endTime: "N/A",
          status: "no-session",
        });
        setAttendanceAction({
          timeIn: null,
          timeOut: null,
          checkInDisabled: true,
          checkOutDisabled: true,
        });
      }
    } catch (error) {
      console.error("Network error:", error);
    }
  };

  const formatTime = (timeString) => {
    if (!timeString || timeString === "N/A") return "N/A";
    const [hours, minutes] = timeString.split(":");
    const date = new Date();
    date.setHours(hours);
    date.setMinutes(minutes);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading attendance data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md w-full">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </div>
    );
  }

  const Icons = {
    user: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    ),
    calendar: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
      </svg>
    ),
    bell: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
    ),
    qrCode: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="7" height="7"></rect>
        <rect x="14" y="3" width="7" height="7"></rect>
        <rect x="14" y="14" width="7" height="7"></rect>
        <rect x="3" y="14" width="7" height="7"></rect>
      </svg>
    ),
    logout: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
      </svg>
    ),
    menu: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <line x1="3" y1="18" x2="21" y2="18"></line>
      </svg>
    ),
    close: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    ),
    cap: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
        <path d="M2 17l10 5 10-5"></path>
        <path d="M2 12l10 5 10-5"></path>
      </svg>
    ),
    chevronDown: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    ),
  };

  const attendanceRate = studentInfo.attendanceRate;
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <nav className="w-full bg-blue-700 text-white py-4 px-4 md:px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="h-8 w-8 mr-2 text-white">{Icons.cap}</span>
            <Link to="/dashboard" className="text-2xl font-bold">
              NSTP Management System
            </Link>
          </div>
          <div className="hidden md:flex space-x-4 items-center">
            <Link
              to="/view-attendance"
              className="py-2 px-3 flex items-center text-white bg-blue-600 rounded-md transition"
            >
              <span className="h-5 w-5 mr-1">{Icons.calendar}</span>
              <span>Attendance</span>
            </Link>
            <Link
              to="/notifications"
              className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition"
            >
              <span className="h-5 w-5 mr-1">{Icons.bell}</span>
              <span>Notifications</span>
            </Link>
            <Link
              to="/generate-qr"
              className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition"
            >
              <span className="h-5 w-5 mr-1">{Icons.qrCode}</span>
              <span>QR Code</span>
            </Link>
            <div className="relative" onClick={toggleDropdown}>
              <button className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition">
                <span className="h-5 w-5 mr-1">{Icons.user}</span>
                <span>Profile</span>
                <span className="h-5 w-5 ml-1">{Icons.chevronDown}</span>
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
                  <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      role="menuitem"
                    >
                      Edit Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      role="menuitem"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          <button
            className="md:hidden text-white p-2 focus:outline-none"
            onClick={toggleMobileMenu}
          >
            <span className="h-6 w-6">
              {mobileMenuOpen ? Icons.close : Icons.menu}
            </span>
          </button>
        </div>
      </nav>
      {mobileMenuOpen && (
        <div className="md:hidden bg-blue-600 text-white">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/view-attendance"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center bg-blue-500 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.calendar}</span>
              Attendance
            </Link>
            <Link
              to="/notifications"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.bell}</span>
              Notifications
            </Link>
            <Link
              to="/generate-qr"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.qrCode}</span>
              QR Code
            </Link>
            <div className="relative" onClick={toggleDropdown}>
              <button className="w-full text-left block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition">
                <span className="h-5 w-5 mr-2">{Icons.user}</span>
                Profile
                <span className="h-5 w-5 ml-auto">{Icons.chevronDown}</span>
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
                  <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      role="menuitem"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Edit Profile
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      role="menuitem"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      <main className="flex-grow p-4 max-w-6xl mx-auto w-full">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {studentInfo.name}
              </h2>
              <p className="text-gray-600">
                {studentInfo.id} | {studentInfo.course}
              </p>
              <p className="text-gray-600">
                {studentInfo.year} - {studentInfo.section} |{" "}
                {studentInfo.nstpType}
              </p>
            </div>
            <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end">
              <div className="flex items-center">
                <div className="text-lg font-bold text-blue-600">
                  {attendanceRate}%
                </div>
                <div className="ml-2 text-sm text-gray-600">
                  Attendance Rate
                </div>
              </div>
              <div className="flex space-x-4 mt-2">
                <div className="flex items-center">
                  <div className="h-3 w-3 rounded-full bg-green-500 mr-1"></div>
                  <div className="text-sm text-gray-600">
                    Present: {studentInfo.presentSessions}
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="h-3 w-3 rounded-full bg-yellow-500 mr-1"></div>
                  <div className="text-sm text-gray-600">
                    Late: {studentInfo.lateSessions}
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="h-3 w-3 rounded-full bg-red-500 mr-1"></div>
                  <div className="text-sm text-gray-600">
                    Absent: {studentInfo.absentSessions}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Today's Schedule
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="text-blue-600 mt-1 mr-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                    <line x1="16" x2="16" y1="2" y2="6" />
                    <line x1="8" x2="8" y1="2" y2="6" />
                    <line x1="3" x2="21" y1="10" y2="10" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Date</div>
                  <div className="font-medium">{currentSession.date}</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-blue-600 mt-1 mr-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Time</div>
                  <div className="font-medium">
                    {formatTime(currentSession.startTime)} - {formatTime(currentSession.endTime)}
                  </div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-blue-600 mt-1 mr-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Location</div>
                  <div className="font-medium">
                    {currentSession.location || "Magsija, Balilihan"}
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="text-blue-600 mt-1 mr-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Topic</div>
                  <div className="font-medium">{currentSession.topic}</div>
                </div>
              </div>
              <div className="flex items-start">
                <div className="text-blue-600 mt-1 mr-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 11.08V12a10 10 0 0 0-1-5.93" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Status</div>
                  <div
                    className={`font-medium ${currentSession.status === "present"
                      ? "text-green-600"
                      : currentSession.status === "absent"
                        ? "text-red-600"
                        : currentSession.status === "no-session"
                          ? "text-blue-600"
                          : "text-gray-600"
                      }`}
                  >
                    {currentSession.status === "no-session"
                      ? "No Session Today"
                      : currentSession.status
                        ? currentSession.status.charAt(0).toUpperCase() +
                        currentSession.status.slice(1)
                        : "Not Checked In"}
                  </div>
                </div>
              </div>
              <div className="flex flex-col mt-4 space-y-2">
                {attendanceAction.timeIn && (
                  <div className="text-sm">
                    <span className="text-gray-600">Time In:</span>
                    <span className="font-medium ml-1">
                      {formatTime(attendanceAction.timeIn)}
                    </span>
                  </div>
                )}
                {attendanceAction.timeOut && (
                  <div className="text-sm">
                    <span className="text-gray-600">Time Out:</span>
                    <span className="font-medium ml-1">
                      {formatTime(attendanceAction.timeOut)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold text-gray-800">
              Attendance History
            </h2>
            <p className="text-sm text-gray-500">
              Attendance record for this semester
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Topic
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time In
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time Out
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {attendanceHistory.map((session) => (
                  <tr key={session.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {session.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {session.topic}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                      <span
                        className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${session.status === "present"
                          ? "bg-green-100 text-green-800"
                          : session.status === "absent"
                            ? "bg-red-100 text-red-800"
                            : session.status === "late"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                      >
                        {session.status.charAt(0).toUpperCase() +
                          session.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">
                      {session.timeIn ? formatTime(session.timeIn) : "-"}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center text-gray-500">
                      {session.timeOut ? formatTime(session.timeOut) : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <footer className="bg-blue-800 text-white py-4 px-6 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">
              &copy; 2025 NSTP Management System. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-4">
            <Link
              to="/term-of-service"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm hover:underline"
            >
              Term Of Service
            </Link>
            <Link
              to="/privacy-policy"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact-support"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm hover:underline"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Attendance;

import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import SelectNSTPModal from "./SelectNSTPModal";

const DashboardStudent = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showNSTPModal, setShowNSTPModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [announcements, setAnnouncements] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [stats, setStats] = useState({
    totalAttendance: 0,
    absences: 0,
    tardiness: 0,
  });
  const hasCheckedNSTP = useRef(false);
  const [userPicture, setUserPicture] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setLoading(false);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    if (user?.email && !hasCheckedNSTP.current) {
      hasCheckedNSTP.current = true;
      checkNSTPSelection(user.email);
      fetchAnnouncements();
      fetchUpcomingEvents();
      fetchAttendanceStats();
      fetchUserPicture(user.email);
    }
  }, [user]);

  const checkNSTPSelection = async (email) => {
    console.log("Checking NSTP selection for email:", email);
    try {
      const response = await fetch("http://localhost/apiiii/nstpprogram.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          action: "check_nstp_selection",
          email: email,
        }),
      });

      const text = await response.text();
      console.log("Raw Response:", text);
      try {
        const result = JSON.parse(text);
        console.log("NSTP API Response:", result);

        if (result.success && result.hasSelection) {
          setUser((prevUser) => {
            if (prevUser?.nstpProgram !== result.program) {
              const updatedUser = { ...prevUser, nstpProgram: result.program };
              localStorage.setItem("user", JSON.stringify(updatedUser));
              return updatedUser;
            }
            return prevUser;
          });
          setShowNSTPModal(false);
        } else {
          setShowNSTPModal(true);
        }
      } catch (jsonError) {
        console.error("Invalid JSON response from API:", text);
      }
    } catch (error) {
      console.error("Error checking NSTP selection:", error);
    }
  };

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch("http://localhost/apiiii/fetchannouncement.php");
      const data = await response.json();
      setAnnouncements(data);
    } catch (error) {
      console.error("Error fetching announcements:", error);
    }
  };

  const fetchUpcomingEvents = async () => {
    try {
      const response = await fetch("http://localhost/apiiii/fetchevent.php");
      const data = await response.json();
      setUpcomingEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const fetchAttendanceStats = async () => {
    try {
      const response = await fetch("http://localhost/apiiii/attendanceStudent.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          action: "get_attendance_history",
          student_id: user.id,
        }),
      });

      const result = await response.json();

      if (result.success) {
        const attendanceHistory = result.attendanceHistory;
        let totalAttendance = 0;
        let absences = 0;
        let tardiness = 0;

        attendanceHistory.forEach((record) => {
          if (record.status === 'present') {
            totalAttendance++;
          } else if (record.status === 'absent') {
            absences++;
          } else if (record.status === 'late') {
            tardiness++;
          }
        });

        setStats({
          totalAttendance,
          absences,
          tardiness,
        });
      } else {
        console.error("Failed to fetch attendance history:", result.error);
      }
    } catch (error) {
      console.error("Error fetching attendance history:", error);
    }
  };

  const fetchUserPicture = async (email) => {
    if (!email) {
      console.error("Error: Email is required to fetch user picture");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`http://localhost/apiiii/fetchpicture.php?email=${encodeURIComponent(email)}`);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        setUserPicture(data.picture);
      } else {
        console.error("Error fetching user picture:", data.error);
      }
    } catch (error) {
      console.error("Error fetching user picture:", error);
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

  const handleProgramSelection = async (selectedProgram) => {
    console.log("Selected Program:", selectedProgram);
    if (!user?.name || !user?.email) {
      console.error("Error: User name or email is missing.");
      return;
    }

    const requestBody = {
      action: "add_nstp_selection",
      name: user.name,
      email: user.email,
      program: selectedProgram,
    };

    try {
      const response = await fetch("http://localhost/apiiii/nstpprogram.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(requestBody),
      });

      const text = await response.text();
      console.log("Raw Response:", text);

      try {
        const data = JSON.parse(text);
        console.log("Parsed Response:", data);

        if (data.success) {
          const updatedUser = { ...user, nstpProgram: selectedProgram };
          setUser(updatedUser);
          localStorage.setItem("user", JSON.stringify(updatedUser));
          setShowNSTPModal(false);
        } else {
          console.error("Failed to update NSTP selection:", data.error);
          alert("Error: " + (data.error || "Failed to update NSTP selection"));
        }
      } catch (jsonError) {
        console.error("Invalid JSON response:", jsonError, text);
        alert("Error: Invalid response from server");
      }
    } catch (error) {
      console.error("API Request Failed:", error);
      alert("Network error. Please check your connection and try again.");
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  // SVG Icons
  const Icons = {
    user: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="25"
        height="25"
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
    clipboard: (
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
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
      </svg>
    ),
    book: (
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
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
      </svg>
    ),
    location: (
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
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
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
    chart: (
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
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
      </svg>
    ),
    settings: (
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
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
      </svg>
    ),
    medal: (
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
        <circle cx="12" cy="8" r="7"></circle>
        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
      </svg>
    )
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation Bar - Updated with gradient and better styling */}
      <nav className="w-full bg-gradient-to-r from-blue-800 to-blue-600 text-white py-4 px-4 md:px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="h-8 w-8 mr-2 text-white">{Icons.cap}</span>
            <Link to="/dashboard" className="text-2xl font-bold">
              NSTP Management System
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-4 items-center">
            <Link
              to="/view-attendance"
              className="py-2 px-3 flex items-center text-white hover:bg-blue-500 rounded-md transition duration-300"
            >
              <span className="h-5 w-5 mr-1">{Icons.calendar}</span>
              <span>Attendance</span>
            </Link>
            <Link
              to="/notifications"
              className="py-2 px-3 flex items-center text-white hover:bg-blue-500 rounded-md transition duration-300"
            >
              <span className="h-5 w-5 mr-1">{Icons.bell}</span>
              <span>Notifications</span>
            </Link>
            <Link
              to="/generate-qr"
              className="py-2 px-3 flex items-center text-white hover:bg-blue-500 rounded-md transition duration-300"
            >
              <span className="h-5 w-5 mr-1">{Icons.qrCode}</span>
              <span>QR Code</span>
            </Link>
            <div className="relative">
              <button
                onClick={toggleDropdown}
                className="py-2 px-3 flex items-center text-white hover:bg-blue-500 rounded-md transition duration-300"
              >
                <span className="h-5 w-5 mr-1">{Icons.user}</span>
                <span>Profile</span>
                <span className="h-5 w-5 ml-1">{Icons.chevronDown}</span>
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl z-10 overflow-hidden">
                  <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition duration-300"
                      role="menuitem"
                    >
                      <div className="flex items-center">
                        <span className="h-4 w-4 mr-2">{Icons.settings}</span>
                        Edit Profile
                      </div>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 transition duration-300"
                      role="menuitem"
                    >
                      <div className="flex items-center">
                        <span className="h-4 w-4 mr-2">{Icons.logout}</span>
                        Logout
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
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


      {/* Mobile Menu - Improved styling with animations */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gradient-to-r from-blue-700 to-blue-600 text-white">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/view-attendance"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.calendar}</span>
              Attendance
            </Link>
            <Link
              to="/notifications"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.bell}</span>
              Notifications
            </Link>
            <Link
              to="/generate-qr"
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.qrCode}</span>
              QR Code
            </Link>
            <div className="relative" onClick={toggleDropdown}>
              <button className="w-full text-left block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition duration-300">
                <span className="h-5 w-5 mr-2">{Icons.user}</span>
                Profile
                <span className="h-5 w-5 ml-auto">{Icons.chevronDown}</span>
              </button>
              {dropdownOpen && (
                <div className="bg-blue-800 rounded-md mt-1 overflow-hidden">
                  <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-white hover:bg-blue-700"
                      role="menuitem"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <div className="flex items-center">
                        <span className="h-4 w-4 mr-2">{Icons.settings}</span>
                        Edit Profile
                      </div>
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-white hover:bg-blue-700"
                      role="menuitem"
                    >
                      <div className="flex items-center">
                        <span className="h-4 w-4 mr-2">{Icons.logout}</span>
                        Logout
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Content - Enhanced layout and card design */}
      <div className="flex-grow p-4 md:p-6 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="w-full flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
          ) : user ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* User Profile Card - Redesigned with better visuals */}
              <div className="col-span-1 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
                <div className="flex flex-col items-center mb-4">
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center overflow-hidden">
                    {userPicture ? (
                      <img
                        src={`data:image/jpeg;base64,${userPicture}`}
                        alt="User"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="flex items-center justify-center text-5xl">{Icons.user}</span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>
                  <p className="text-gray-600">{user.email}</p>
                </div>

                {/* NSTP Program Selection - Enhanced visuals */}
                <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                  <h3 className="font-semibold text-gray-700 mb-2 flex items-center">
                    <span className="h-5 w-5 mr-2 text-blue-600">{Icons.medal}</span>
                    NSTP Program
                  </h3>
                  {user.nstpProgram ? (
                    <div className="bg-white p-3 rounded-lg shadow-sm">
                      <p className="text-lg flex items-center justify-center">
                        <span className="h-5 w-5 mr-2 text-blue-600">
                          {Icons.clipboard}
                        </span>
                        <span className="font-semibold text-blue-600">
                          {user.nstpProgram === "ROTC"
                            ? "ROTC (Reserve Officers' Training Corps)"
                            : "CWTS (Civic Welfare Training Service)"}
                        </span>
                      </p>
                    </div>
                  ) : (
                    <div className="text-center bg-white p-3 rounded-lg shadow-sm">
                      <p className="text-red-500 mb-2">
                        No NSTP program selected.
                      </p>
                      <button
                        onClick={() => setShowNSTPModal(true)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                      >
                        Select program
                      </button>
                    </div>
                  )}
                </div>

                {/* Attendance Stats */}
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-700 mb-4">
                    Attendance Overview
                  </h3>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">
                        {stats.totalAttendance}
                      </p>
                      <p className="text-xs text-gray-600">Present</p>
                    </div>
                    <div className="p-3 bg-red-50 rounded-lg">
                      <p className="text-2xl font-bold text-red-600">
                        {stats.absences}
                      </p>
                      <p className="text-xs text-gray-600">Absent</p>
                    </div>
                    <div className="p-3 bg-yellow-50 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">
                        {stats.tardiness}
                      </p>
                      <p className="text-xs text-gray-600">Late</p>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <Link
                      to="/view-attendance"
                      className="text-blue-600 hover:underline text-sm flex items-center justify-center"
                    >
                      View detailed attendance{" "}
                      <span className="h-4 w-4 ml-1">{Icons.calendar}</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Middle Section - Announcements */}
              <div className="col-span-1 lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <span className="h-5 w-5 mr-2 text-blue-600">
                    {Icons.bell}
                  </span>
                  Announcements
                </h2>
                <div className="space-y-4">
                  {announcements.map((announcement) => (
                    <div key={announcement.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-blue-700">
                          {announcement.topic} {/* Use announcement.topic */}
                        </h3>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                          {announcement.date}
                        </span>
                      </div>
                      <p className="text-gray-600 mt-2 text-sm">
                        {announcement.content}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Upcoming Events Section - FIXED TO PREVENT OVERLAP */}
                <h2 className="text-xl font-bold mt-8 mb-4 flex items-center">
                  <span className="h-5 w-5 mr-2 text-blue-600">
                    {Icons.calendar}
                  </span>
                  Upcoming Events
                </h2>

                {/* Fixed grid layout for upcoming events */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.id}
                      className="p-4 border border-gray-200 rounded-lg bg-gray-50 hover:shadow-md transition"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                        <h3 className="font-semibold text-blue-700 mb-1 sm:mb-0 break-words max-w-full sm:max-w-xs">
                          {event.topic}
                        </h3>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full w-fit shrink-0 sm:ml-2">
                          {event.date}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mt-2 flex items-start overflow-hidden">
                        <span className="h-4 w-4 mr-3 text-gray-400 flex-shrink-0 mt-0.5 mb-3">
                          {Icons.location}
                        </span>
                        <span className="break-words overflow-ellipsis overflow-hidden">
                          {event.location}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>

                {/* Quick Access Tools */}
                <div className="mt-8">
                  <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Link
                      to="/generate-qr"
                      className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition flex flex-col items-center"
                    >
                      <span className="h-8 w-8 text-blue-600 mb-2">
                        {Icons.qrCode}
                      </span>
                      <span className="text-sm font-medium">Generate QR</span>
                    </Link>
                    <Link
                      to="/profile"
                      className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition flex flex-col items-center"
                    >
                      <span className="h-8 w-8 text-green-600 mb-2">
                        {Icons.user}
                      </span>
                      <span className="text-sm font-medium">Edit Profile</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center p-8">
              <p className="text-red-500">
                Session expired. Please log in again.
              </p>
              <button
                onClick={() => navigate("/login")}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Go to Login
              </button>
            </div>
          )}
        </div>
      </div>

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

      {user && (
        <SelectNSTPModal
          isOpen={showNSTPModal}
          onClose={() => setShowNSTPModal(false)}
          onSelect={handleProgramSelection}
          user={user}
        />
      )}
    </div>
  );
};

export default DashboardStudent;
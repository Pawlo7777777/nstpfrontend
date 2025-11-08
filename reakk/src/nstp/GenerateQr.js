import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { useNavigate, Link } from "react-router-dom";

const GenerateQr = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [qrCodeValue, setQrCodeValue] = useState("");
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    // Retrieve the user's data from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setEmail(userData.email);
      setQrCodeValue(userData.email);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
    setQrCodeValue(event.target.value);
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

  // SVG Icons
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

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation Bar */}
      <nav className="w-full bg-blue-700 text-white py-4 px-4 md:px-6 shadow-lg">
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
              className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition"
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
              className="py-2 px-3 flex items-center text-white bg-blue-600 rounded-md transition"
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
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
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
              className="block py-2 px-3 rounded-md text-base font-medium flex items-center bg-blue-500 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="h-5 w-5 mr-2">{Icons.qrCode}</span>
              Qr Code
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

      {/* Main Content - QR Code Generator */}
      <div className="flex-grow p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center">
              <span className="h-6 w-6 mr-2 text-blue-600">{Icons.qrCode}</span>
              Generate QR Code
            </h2>

            <div className="max-w-md mx-auto">
              
                <p className="text-gray-500 text-sm mt-1">This QR code is linked to your account.</p>

              <div className="flex flex-col items-center mt-8 mb-6">
                {qrCodeValue ? (
                  <div className="p-4 bg-white border-2 border-blue-200 rounded-lg shadow-md">
                    <QRCodeCanvas value={qrCodeValue} size={256} />
                  </div>
                ) : (
                  <p className="text-gray-600">Enter an email to generate a QR code.</p>
                )}

                <p className="text-gray-700 text-center mt-4">
                  Show this QR code to your instructor to mark your attendance.
                </p>
              </div>

              <div className="flex justify-center mt-4">
                <Link
                  to="/dashboard"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition flex items-center"
                >
                  Back to Dashboard
                </Link>
              </div>
            </div>
          </div>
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
    </div>
  );
};

export default GenerateQr;

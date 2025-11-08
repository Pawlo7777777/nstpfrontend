import React, { useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Alpha from "./Program/Alpha";
import Bravo from "./Program/Bravo";
import Charlie from "./Program/Charlie";
import Delta from "./Program/Delta";
import Echo from "./Program/Echo";
import Foxtrot from "./Program/Foxtrot";
import Cwts from "./Program/Cwts";
import PostNotification from "./PostNotification";
import QrScanner from "./QrScanner";
import AddRotc from "./Program/AddRotc";
import AddCwts from "./Program/AddCwts";
import AdminProfile from "./AdminProfile";
import PostAnnouncement from "./PostAnnouncement";
import PostEvent from "./PostEvent";

const DashboardAdmin = () => {
  const location = useLocation();
  const { email } = location.state || {};
  const [activeSection, setActiveSection] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [postDropdownOpen, setPostDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      try {
        localStorage.removeItem("authToken");
        const response = await fetch("http://localhost/apiiii/logout.php", {
          method: "POST",
          credentials: "include",
        });
        if (response.ok) {
          console.log("Logout successful");
        } else {
          console.error("Logout failed on the server");
        }
      } catch (error) {
        console.error("Error during logout:", error);
      } finally {
        console.log("Navigating to login page");
        navigate("/login");
      }
    }
  };

  const navItems = [
    { id: "rotc", label: "ROTC", icon: "👨‍🦲" },
    { id: "cwts", label: "CWTS", icon: "👨" },
    { id: "scanqr", label: "Scan QR", icon: "📲" },
    { id: "profile", label: "Profile", icon: "👤" },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div className="p-6">
            <h1 className="text-3xl font-semibold mb-6">Welcome back, Admin!</h1>
            <h2 className="text-2xl font-semibold mb-6">Dashboard</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <button
                className="bg-blue-500 text-white py-4 px-6 rounded-lg shadow hover:bg-blue-600 transition-all"
                onClick={() => setActiveSection("addRotc")}
              >
                Add ROTC Students
              </button>
              <button
                className="bg-blue-500 text-white py-4 px-6 rounded-lg shadow hover:bg-blue-600 transition-all"
                onClick={() => setActiveSection("addCwts")}
              >
                Add CWTS Students
              </button>
              <button
                className="bg-blue-500 text-white py-4 px-6 rounded-lg shadow hover:bg-blue-600 transition-all"
                onClick={() => setActiveSection("scanqr")}
              >
                Scan QR
              </button>
            </div>
          </div>
        );
      case "rotc":
        return (
          <div className="p-6">
            <h2 className="text-3xl font-semibold mb-6 text-center">ROTC Companies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {["Alpha", "Bravo", "Charlie", "Delta", "Echo", "Foxtrot"].map(
                (unit) => (
                  <div
                    key={unit}
                    className="bg-blue-500 text-white py-4 px-6 rounded-lg shadow hover:bg-blue-600 transition-all cursor-pointer"
                    onClick={() => setActiveSection(unit.toLowerCase())}
                  >
                    <h3 className="text-lg font-500 text-center">{unit}</h3>
                  </div>
                )
              )}
            </div>
          </div>
        );
      case "addRotc":
        return <AddRotc />;
      case "addCwts":
        return <AddCwts />;
      case "alpha":
        return <Alpha selectedUnit="Alpha" />;
      case "bravo":
        return <Bravo selectedUnit="Bravo" />;
      case "charlie":
        return <Charlie selectedUnit="Charlie" />;
      case "delta":
        return <Delta selectedUnit="Delta" />;
      case "echo":
        return <Echo selectedUnit="Echo" />;
      case "foxtrot":
        return <Foxtrot selectedUnit="Foxtrot" />;
      case "cwts":
        return <Cwts />;
      case "scanqr":
        return <QrScanner />;
      case "notification":
        return <PostNotification />;
      case "profile":
        return <AdminProfile email={email} />;
      case "announcement":
        return <PostAnnouncement />;
      case "event":
        return <PostEvent />;
      default:
        return <div className="p-6">Select a section from the navigation</div>;
    }
  };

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
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <nav className="w-full bg-blue-700 text-white py-4 px-4 md:px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="h-8 w-8 text-white">{Icons.cap}</span>
            <h1
              className="text-2xl font-bold cursor-pointer"
              onClick={() => setActiveSection("dashboard")}
            >
              NSTP Management System
            </h1>
          </div>

          <div className="hidden md:flex space-x-4 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition ${
                  activeSection === item.id ? "bg-blue-600" : ""
                }`}
              >
                <span className="h-5 w-5 mr-1">
                  {item.id === "profile" ? Icons.user : item.id === "scanqr" ? Icons.qrCode : item.icon}
                </span>
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
            <div className="relative">
              <button
                onClick={() => setPostDropdownOpen(!postDropdownOpen)}
                className="py-2 px-3 flex items-center text-white hover:bg-blue-600 rounded-md transition"
              >
                <span className="h-5 w-5 mr-1">{Icons.bell}</span>
                <span className="text-xs">Post</span>
              </button>
              {postDropdownOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10">
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-200"
                    onClick={() => setActiveSection("notification")}
                  >
                    Post Notification
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-200"
                    onClick={() => setActiveSection("announcement")}
                  >
                    Post Announcement
                  </button>
                  <button
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-200"
                    onClick={() => setActiveSection("event")}
                  >
                    Post Event
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="py-2 px-3 flex items-center text-red-300 hover:text-red-100 hover:bg-red-600 rounded-md transition"
            >
              <span className="h-5 w-5 mr-1">{Icons.logout}</span>
              <span className="text-xs">Logout</span>
            </button>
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
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className="block w-full py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
              >
                <span className="h-5 w-5 mr-2">{item.id === "profile" ? Icons.user : item.id === "scanqr" ? Icons.qrCode : item.icon}</span>
                {item.label}
              </button>
            ))}
            <div className="relative">
              <button
                onClick={() => setPostDropdownOpen(!postDropdownOpen)}
                className="block w-full py-2 px-3 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
              >
                <span className="h-5 w-5 mr-2">{Icons.bell}</span>
                Post
              </button>
              {postDropdownOpen && (
                <div className="mt-2 space-y-2">
                  <button
                    className="block w-full py-2 px-4 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
                    onClick={() => setActiveSection("notification")}
                  >
                    Post Notification
                  </button>
                  <button
                    className="block w-full py-2 px-4 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
                    onClick={() => setActiveSection("announcement")}
                  >
                    Post Announcement
                  </button>
                  <button
                    className="block w-full py-2 px-4 rounded-md text-base font-medium flex items-center hover:bg-blue-500 transition"
                    onClick={() => setActiveSection("event")}
                  >
                    Post Event
                  </button>
                </div>
              )}
            </div>
            <button
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left block py-2 px-3 rounded-md text-base font-medium flex items-center text-red-300 hover:bg-red-600 hover:text-white transition"
            >
              <span className="h-5 w-5 mr-2">{Icons.logout}</span>
              Logout
            </button>
          </div>
        </div>
      )}

      <div className="flex-grow p-4 md:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="max-w-7xl mx-auto">{renderContent()}</div>
          </motion.div>
        </AnimatePresence>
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
              className="text-sm hover:underline"
            >
              Term Of Service
            </Link>
            <Link
              to="/privacy-policy"
              className="text-sm hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact-support"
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

export default DashboardAdmin;

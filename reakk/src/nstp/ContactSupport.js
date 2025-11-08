import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ContactSupport = () => {

  const Icons = {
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
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <nav className="w-full bg-blue-700 text-white py-4 px-4 md:px-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="h-8 w-8 mr-2 text-white">{Icons.cap}</span>
            <h1 className="text-2xl font-bold">
              <a href="#" className="hover:none">
                NSTP Management System
              </a>
            </h1>
          </div>
        </div>
      </nav>


      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg border border-gray-300">
          <h1 className="text-3xl font-bold text-center text-gray-800">Contact Support</h1>
          <p className="text-gray-600">
            If you have any questions or need assistance, please feel free to contact our support team. We are here to help!
          </p>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Support Options</h2>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">1. NSTP Help Center</h3>
              <p className="text-gray-600">
                Visit our comprehensive Help Center at <a href="https://help.nstpmanagement.edu" className="text-indigo-600 hover:underline">help.nstpmanagement.edu</a> to find answers to frequently asked questions, tutorials, and troubleshooting guides specific to:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Student enrollment and account setup</li>
                <li>Attendance tracking</li>
                <li>Project documentation</li>
                <li>Grade submission</li>
                <li>Completion certification</li>
                <li>Administrative functions</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">2. Email Support</h3>
              <p className="text-gray-600">
                For general inquiries and non-urgent issues:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Students: <a href="mailto:studenthelp@nstpmanagement.edu" className="text-indigo-600 hover:underline">studenthelp@nstpmanagement.edu</a></li>
                <li>Instructors: <a href="mailto:facultyhelp@nstpmanagement.edu" className="text-indigo-600 hover:underline">facultyhelp@nstpmanagement.edu</a></li>
                <li>Administrators: <a href="mailto:adminhelp@nstpmanagement.edu" className="text-indigo-600 hover:underline">adminhelp@nstpmanagement.edu</a></li>
              </ul>
              <p className="text-gray-600">Response time: Within 24 hours (business days)</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">3. Institutional Support</h3>
              <p className="text-gray-600">
                For school coordinators and NSTP directors:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Email: <a href="mailto:institutional@nstpmanagement.edu" className="text-indigo-600 hover:underline">institutional@nstpmanagement.edu</a></li>
                <li>Phone: (555) 123-4567</li>
              </ul>
              <p className="text-gray-600">Response time: Within 12 hours (business days)</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">4. Technical Support</h3>
              <p className="text-gray-600">
                For system access, integration, and technical issues:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Email: <a href="mailto:techsupport@nstpmanagement.edu" className="text-indigo-600 hover:underline">techsupport@nstpmanagement.edu</a></li>
              </ul>
              <p className="text-gray-600">Response time: Within 48 hours (business days)</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">5. Live Chat</h3>
              <p className="text-gray-600">
                Available Monday through Friday, 8:00 AM to 6:00 PM:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Access live chat through your NSTP dashboard</li>
                <li>Available for all users during enrollment periods</li>
                <li>Available year-round for coordinators and administrators</li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Before Contacting Support</h2>
            <p className="text-gray-600">
              To help us resolve your issue more quickly, please include the following information:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Your full name and user role (student, instructor, coordinator)</li>
              <li>Your institution and NSTP component (CWTS, LTS, ROTC)</li>
              <li>Student/faculty ID number</li>
              <li>Detailed description of the issue</li>
              <li>Steps to reproduce the problem</li>
              <li>Screenshots (if relevant)</li>
              <li>Error messages received (if any)</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Business Hours</h2>
            <p className="text-gray-600">
              Our support team is available:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Monday through Friday</li>
              <li>8:00 AM to 6:00 PM</li>
              <li>Extended hours during enrollment periods and end-of-semester processing</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Priority Support</h2>
            <p className="text-gray-600">
              During critical periods (enrollment, grade submission deadlines, end-of-semester processing), we provide extended support:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Extended hours: 7:00 AM to 9:00 PM</li>
              <li>Weekend support: 9:00 AM to 5:00 PM</li>
              <li>Increased staff for faster response times</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Common Support Issues</h2>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">For Students</h3>
              <ul className="list-disc list-inside text-gray-600">
                <li>Account activation</li>
                <li>Enrollment verification</li>
                <li>Attendance issues</li>
                <li>Service hour tracking</li>
                <li>Certificate generation</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">For Instructors</h3>
              <ul className="list-disc list-inside text-gray-600">
                <li>Class roster management</li>
                <li>Attendance recording</li>
                <li>Grade submission</li>
                <li>Activity documentation</li>
                <li>Report generation</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">For Administrators</h3>
              <ul className="list-disc list-inside text-gray-600">
                <li>System configuration</li>
                <li>User management</li>
                <li>Program setup</li>
                <li>Compliance reporting</li>
                <li>Data export and backup</li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">In-Person Support</h2>
            <p className="text-gray-600">
              For institutions with active NSTP Management System subscriptions, on-campus support sessions can be scheduled:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Email: <a href="mailto:campusvisit@nstpmanagement.edu" className="text-indigo-600 hover:underline">campusvisit@nstpmanagement.edu</a></li>
              <li>Provide three preferred dates/times</li>
              <li>Request at least two weeks in advance</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Training Resources</h2>
            <p className="text-gray-600">
              Access training materials specific to your role:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Student Training</li>
              <li>Instructor Training</li>
              <li>Administrator Training</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">Feedback and Suggestions</h2>
            <p className="text-gray-600">
              Help us improve the NSTP Management System:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Submit suggestions: <a href="mailto:feedback@nstpmanagement.edu" className="text-indigo-600 hover:underline">feedback@nstpmanagement.edu</a></li>
              <li>Participate in our user survey (distributed each semester)</li>
              <li>Join our user testing program for new features</li>
            </ul>
          </div>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"></textarea>
            </div>
            <button type="submit" className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">Submit</button>
          </form>
        </div>
      </main>

      <footer className="bg-blue-800 text-white py-4 px-6 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-sm">
              &copy; 2025 NSTP Student Portal. All rights reserved.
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

export default ContactSupport;

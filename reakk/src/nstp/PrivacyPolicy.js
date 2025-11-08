import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const PrivacyPolicy = () => {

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
          <h1 className="text-3xl font-bold text-center text-gray-800">Privacy Policy</h1>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">1. Introduction</h2>
            <p className="text-gray-600">
              This Privacy Policy explains how the NSTP Management System ("we," "us," or "our") collects, uses, and discloses information about you when you use our NSTP management website, services, and applications (collectively, the "System").
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">2. Information We Collect</h2>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">2.1 Information You Provide</h3>
              <p className="text-gray-600">
                We collect information you provide directly to us, such as:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Account information (name, student/faculty ID, email address, password)</li>
                <li>Institutional information (school, department, program)</li>
                <li>NSTP enrollment details (component, section, academic year, semester)</li>
                <li>Profile information (profile picture, contact details)</li>
                <li>Academic records (attendance, grades, completion status)</li>
                <li>Community service documentation (project details, service hours, locations)</li>
                <li>Communications with us (support requests, inquiries)</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">2.2 Information We Collect Automatically</h3>
              <p className="text-gray-600">
                When you use our System, we automatically collect certain information, including:
              </p>
              <ul className="list-disc list-inside text-gray-600">
                <li>Log information (IP address, browser type, referring/exit pages)</li>
                <li>Device information (device identifier, operating system)</li>
                <li>Usage information (interactions with our System)</li>
                <li>Location information (based on IP address or optional GPS data for field activities)</li>
                <li>Cookies and similar technologies (as described in our Cookie Policy)</li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">3. How We Use Your Information</h2>
            <p className="text-gray-600">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>Provide, maintain, and improve the NSTP Management System</li>
              <li>Create and maintain your account and enrollment records</li>
              <li>Track NSTP attendance, participation, and completion</li>
              <li>Generate reports for educational institutions and authorized government agencies</li>
              <li>Send technical notices, updates, security alerts, and support messages</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Communicate with you about NSTP activities, requirements, and deadlines</li>
              <li>Monitor and analyze trends, usage, and activities</li>
              <li>Detect, investigate, and prevent fraudulent records or other improper activities</li>
              <li>Comply with NSTP reporting requirements and educational regulations</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">4. How We Share Your Information</h2>
            <p className="text-gray-600">
              We may share information about you as follows:
            </p>
            <ul className="list-disc list-inside text-gray-600">
              <li>With your educational institution and authorized NSTP administrators</li>
              <li>With your NSTP instructors and program coordinators</li>
              <li>With authorized government agencies overseeing NSTP implementation</li>
              <li>With vendors, service providers, and consultants that perform services for us</li>
              <li>In response to a request for information if we believe disclosure is in accordance with any applicable law, regulation, or legal process</li>
              <li>To protect the rights, property, and safety of the NSTP Management System, our users, and the public</li>
              <li>In connection with, or during negotiations of, any merger, sale of system assets, financing, or acquisition</li>
              <li>With your consent or at your direction</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">5. Data Retention</h2>
            <p className="text-gray-600">
              We store NSTP records and related information for the duration required by educational regulations and NSTP program requirements, typically for the entire period of a student's enrollment plus a retention period after graduation or program completion as required by law.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">6. Data Security</h2>
            <p className="text-gray-600">
              We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction. All NSTP records are maintained with appropriate security protocols in compliance with educational data security standards.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">7. Your Rights and Choices</h2>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">7.1 Account Information</h3>
              <p className="text-gray-600">
                You may update, correct, or delete certain account information at any time by logging into your account. Official NSTP records, once verified, can only be modified through appropriate administrative channels.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">7.2 Access to Records</h3>
              <p className="text-gray-600">
                Students have the right to access their NSTP records. Requests for official transcripts or completion certificates should be directed through proper institutional channels.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">7.3 Cookies</h3>
              <p className="text-gray-600">
                Most web browsers are set to accept cookies by default. You can usually choose to set your browser to remove or reject cookies. Please note that if you choose to remove or reject cookies, this could affect the availability and functionality of our System.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium text-gray-700">7.4 Communications</h3>
              <p className="text-gray-600">
                You may opt out of receiving non-essential communications from us by following the instructions in those messages. You cannot opt out of receiving administrative communications related to your NSTP enrollment, such as attendance confirmations, grade notifications, or program requirements.
              </p>
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">8. Educational Records</h2>
            <p className="text-gray-600">
              The NSTP Management System adheres to applicable laws governing educational records and student privacy. Access to student records is limited to authorized personnel with legitimate educational interest.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">9. Children's Privacy</h2>
            <p className="text-gray-600">
              Our System is designed for use by higher education students enrolled in NSTP programs, who are typically 16 years of age or older. We do not knowingly collect personal information from children under 16. If we learn that we have collected personal information from a child under 16, we will promptly delete that information.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">10. Changes to this Privacy Policy</h2>
            <p className="text-gray-600">
              We may change this Privacy Policy from time to time. If we make material changes, we will notify you by email or by posting a notice on our website prior to the change becoming effective. Your continued use of our System after any such update constitutes your acceptance of such changes.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">11. Data Protection Officer</h2>
            <p className="text-gray-600">
              If you have any questions or concerns about our privacy practices, you can contact our Data Protection Officer at <a href="mailto:dpo@nstpmanagement.edu" className="text-indigo-600 hover:underline">dpo@nstpmanagement.edu</a>.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-700">12. Contact Us</h2>
            <p className="text-gray-600">
              If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@nstpmanagement.edu" className="text-indigo-600 hover:underline">privacy@nstpmanagement.edu</a>.
            </p>
          </div>
          <p className="text-gray-600 text-center">Last Updated: March 20, 2025</p>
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

export default PrivacyPolicy;

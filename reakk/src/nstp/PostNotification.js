import React, { useState, useEffect } from "react";

const PostNotification = () => {
  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  };

  const [dateTime, setDateTime] = useState(getCurrentDateTime());
  const [messages, setMessages] = useState({
    what: "",
    when: "", 
    where: "",
    who: "",
    startSession: "",
    endSession: "",
    topic: "",
  });
  const [serverTime, setServerTime] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setDateTime(getCurrentDateTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => {
    setMessages({ ...messages, [e.target.name]: e.target.value });
  };

  const handlePostNotification = async () => {
    if (!messages.what || !messages.topic || !messages.where || !messages.when) {
      alert("Please enter the required information (what, topic, where, and when)");
      return;
    }

    const formData = new FormData();

    // Create session data - let the server handle timestamps
    const sessionData = {
      date: messages.when,
      topic: messages.topic,
      location: messages.where,
      start_time: messages.startSession,
      end_time: messages.endSession
    };

    // Create notification data - let the server handle timestamps
    const notificationData = {
      what: messages.what,
      when_info: messages.when, 
      where_info: messages.where,
      who: messages.who
    };

    // Append all data to formData
    formData.append("sessionData", JSON.stringify(sessionData));
    formData.append("notificationData", JSON.stringify(notificationData));

    try {
      const response = await fetch("http://localhost/apiiii/postnotif.php", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();
      console.log("Raw Response:", text);

      try {
        const result = JSON.parse(text);
        if (result.success) {
          setServerTime(result.server_time || null);
          alert("Notification posted successfully!");
          setMessages({
            what: "",
            when: "", 
            where: "",
            who: "",
            startSession: "",
            endSession: "",
            topic: "",
          });
        } else {
          alert("Failed to post notification: " + result.message);
        }
      } catch (jsonError) {
        console.error("JSON Parse Error:", jsonError);
        alert("Server response is not valid JSON. Check the console for details.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error posting notification. Check console for details.");
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Post Notification</h2>

      {/* Display current date and time */}
      <p className="text-lg text-gray-600 mb-4">{dateTime}</p>
      
      {/* Display server time if available */}
      {serverTime && (
        <p className="text-md text-green-600 mb-4">
          Server recorded time: {serverTime}
        </p>
      )}

      {/* Topic field for sessions table */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-1">Topic</label>
        <input
          type="text"
          name="topic"
          value={messages.topic}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter session topic..."
        />
      </div>

      {/* Input fields for What, When, Where, Who */}
      {["what", "where", "who"].map((field, index) => (
        <div key={index} className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1 capitalize">{field}</label>
          <textarea
            name={field}
            value={messages[field]}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="2"
            placeholder={`Enter ${field}...`}
          />
        </div>
      ))}

      {/* Date picker for When */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-1">When</label>
        <input
          type="date"
          name="when"
          value={messages.when}
          onChange={handleChange}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Input fields for start and end session times */}
      {["startSession", "endSession"].map((field, index) => (
        <div key={index} className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1 capitalize">{field.replace("Session", " Session")}</label>
          <input
            type="datetime-local"
            name={field}
            value={messages[field]}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      ))}

      {/* Post Notification Button */}
      <button
        onClick={handlePostNotification}
        className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-all"
      >
        Post Notification
      </button>
    </div>
  );
};

export default PostNotification;
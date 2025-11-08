import React, { useState } from 'react';

const PostAnnouncement = () => {
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!topic || !message || !date) {
      alert("Please enter the required information (topic, message, and date)");
      return;
    }

    const formData = new FormData();

    const announcement = {
      topic: topic,
      message: message,
      date: date,
    };

    formData.append("announcementData", JSON.stringify(announcement));

    try {
      const response = await fetch("http://localhost/apiiii/postannouncement.php", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();
      console.log("Raw Response:", text);

      try {
        const result = JSON.parse(text);
        if (result.success) {
          alert("Announcement posted successfully!");
          setTopic('');
          setMessage('');
          setDate('');
        } else {
          alert("Failed to post announcement: " + result.message);
        }
      } catch (jsonError) {
        console.error("JSON Parse Error:", jsonError);
        alert("Server response is not valid JSON. Check the console for details.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error posting announcement. Check console for details.");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow-md rounded-md mt-4">
      <h2 className="text-xl font-bold mb-4">Post Announcement</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700">Topic:</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Message:</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            rows="4"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Date:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Post
        </button>
      </form>
    </div>
  );
};

export default PostAnnouncement;

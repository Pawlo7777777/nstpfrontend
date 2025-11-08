import React, { useState } from 'react';

const PostEvent = () => {
  const [topic, setTopic] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const [dateTime, setDateTime] = useState(getCurrentDateTime());

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handlePostEvent = async () => {
    if (!topic || !location || !date) {
      alert("Please enter the required information (topic, location, and date)");
      return;
    }

    const formData = new FormData();

    // Create event data
    const event = {
      location: location,
      topic: topic,
      date: date,
    };

    // Append all data to formData
    formData.append("eventData", JSON.stringify(event));

    try {
      const response = await fetch("http://localhost/apiiii/postevent.php", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();
      console.log("Raw Response:", text);

      try {
        const result = JSON.parse(text);
        if (result.success) {
          alert("Event posted successfully!");
          setTopic('');
          setLocation('');
          setDate('');
        } else {
          alert("Failed to post event: " + result.message);
        }
      } catch (jsonError) {
        console.error("JSON Parse Error:", jsonError);
        alert("Server response is not valid JSON. Check the console for details.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error posting event. Check console for details.");
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow-md rounded-md mt-4">
      <h2 className="text-xl font-bold mb-4">Post Event</h2>
      <p className="text-lg text-gray-600 mb-4 text-center">{dateTime}</p>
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
          <label className="block text-gray-700">Location:</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3 py-2 border rounded-md"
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
          onClick={handlePostEvent}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Post
        </button>
      </form>
    </div>
  );
};

export default PostEvent;

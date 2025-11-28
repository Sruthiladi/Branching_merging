import { useState } from "react";

export default function App() {
  const [event, setEvent] = useState("");
  const [events, setEvents] = useState([]);

  const addEvent = () => {
    if (event.trim() === "") return;
    setEvents([...events, event]);
    setEvent("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Event Calendar</h2>

      <input
        type="text"
        placeholder="Enter Event"
        value={event}
        onChange={(e) => setEvent(e.target.value)}
      />

      <button onClick={addEvent}>Add Event</button>

      <ul>
        {events.map((ev, i) => (
          <li key={i}>{ev}</li>
        ))}
      </ul>
    </div>
  );
}

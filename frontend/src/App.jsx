// Testing CampusConnect CI/CD pipeline
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [activePage, setActivePage] = useState("Events");
  const [eventsError, setEventsError] = useState("");
  const [studentsError, setStudentsError] = useState("");

  useEffect(() => {
    // Fetch events from Event Service
    fetch("/api/events")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Events request failed");
        }
        return response.json();
      })
      .then((data) => {
        setEvents(data);
        setEventsError("");
      })
      .catch(() => {
        setEventsError(
          "Unable to load events. Check whether Event Service is running on port 8081."
        );
      });

    // Fetch students from Student Service
    fetch("/api/students")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Students request failed");
        }
        return response.json();
      })
      .then((data) => {
        setStudents(data);
        setStudentsError("");
      })
      .catch(() => {
        setStudentsError(
          "Unable to load students. Check whether Student Service is running on port 8082."
        );
      });
  }, []);

  const filteredEvents = events.filter((event) =>
    `${event.title} ${event.category} ${event.place}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.department} ${student.interest}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">CampusConnect</h2>
        <p className="sidebar-label">MENU</p>

        <button
          className={activePage === "Events" ? "nav-item active" : "nav-item"}
          onClick={() => setActivePage("Events")}
        >
          🎉 Events
        </button>

        <button
          className={
            activePage === "Students" ? "nav-item active" : "nav-item"
          }
          onClick={() => setActivePage("Students")}
        >
          👥 Students
        </button>

        <div className="sidebar-bottom">
          <span>🎓</span>
          <div>
            <strong>Campus Life</strong>
            <p>Connect. Explore. Grow.</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">YOUR CAMPUS, YOUR COMMUNITY</p>
            <h1>Discover your campus</h1>
            <p className="subtitle">
              Find events, meet people, and make every moment count.
            </p>
          </div>

          <div className="profile-icon">S</div>
        </header>

        <div className="search-box">
          <span>🔎</span>
          <input
            type="text"
            placeholder="Search events or students..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {activePage === "Events" && (
          <section>
            <div className="section-heading">
              <div>
                <h2>Upcoming Events</h2>
                <p>See what's happening around campus.</p>
              </div>
              <span className="count">{filteredEvents.length} events</span>
            </div>

            {eventsError && <p className="error-message">{eventsError}</p>}

            {!eventsError && filteredEvents.length === 0 && (
              <p className="empty-message">
                No events found. Try another search.
              </p>
            )}

            <div className="event-grid">
              {filteredEvents.map((event) => (
                <article className="event-card" key={event.id}>
                  <div className={`event-art ${event.color || "lavender"}`}>
                    <span className="event-icon">{event.icon || "🎉"}</span>
                    <span className="event-category">{event.category}</span>
                  </div>

                  <div className="event-details">
                    <h3>{event.title}</h3>
                    <p>📅 {event.date} · {event.time}</p>
                    <p>📍 {event.place}</p>
                    <div className="event-footer">
                      <span>{event.seats} seats available</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activePage === "Students" && (
          <section>
            <div className="section-heading">
              <div>
                <h2>Meet Students</h2>
                <p>Discover people with similar interests.</p>
              </div>
              <span className="count">{filteredStudents.length} students</span>
            </div>

            {studentsError && (
              <p className="error-message">{studentsError}</p>
            )}

            {!studentsError && filteredStudents.length === 0 && (
              <p className="empty-message">
                No students found. Try another search.
              </p>
            )}

            <div className="student-grid">
              {filteredStudents.map((student) => (
                <article className="student-card" key={student.id}>
                  <div className="student-avatar">
                    {student.initials ||
                      student.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                  </div>

                  <h3>{student.name}</h3>
                  <p>{student.department}</p>
                  <span className="student-year">{student.year}</span>
                  <div className="interest-tag">{student.interest}</div>
                </article>
              ))}
            </div>
          </section>
        )}

        <footer className="footer">
          Made for campus life 💜
        </footer>
      </main>
    </div>
  );
}

export default App;


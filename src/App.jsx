import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">

      {/* Header */}
      <header className="header">
        <h1>Home Service Booking</h1>
        <p>Book trusted professionals at your doorstep</p>
      </header>

      {/* Services */}
      <div className="services">
        <div className="card">
          <div className="icon">🔧</div>
          <h3>Plumber</h3>
          <p>Leakage, pipes & fittings</p>
          <button>Book Now</button>
        </div>

        <div className="card">
          <div className="icon">💡</div>
          <h3>Electrician</h3>
          <p>Wiring & electrical repair</p>
          <button>Book Now</button>
        </div>

        <div className="card">
          <div className="icon">🚗</div>
          <h3>Mechanic</h3>
          <p>Bike & car repair</p>
          <button>Book Now</button>
        </div>
      </div>

      {/* Booking Form */}
      <div className="form-section">
        <h2>Book a Service</h2>

        <form className="form">
          <input type="text" placeholder="Your Name" required />
          <input type="text" placeholder="Address" required />

          <select>
            <option>Select Service</option>
            <option>Plumber</option>
            <option>Electrician</option>
            <option>Mechanic</option>
          </select>

          <input type="date" />

          <button type="submit">Submit</button>
        </form>
      </div>

    </div>
  );
}

export default App;
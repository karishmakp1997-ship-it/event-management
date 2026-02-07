import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar">
      <h2>EventJoy 🎉</h2>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/events">Events</Link></li>
        <li><a href="#featured">Featured</a></li>
      </ul>
    </div>
  );
}

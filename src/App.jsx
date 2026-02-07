import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Featured from "./components/Featured";
import Events from "./components/Events";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Featured />
              <Events />
            </>
          }
        />

        <Route path="/events" element={<Events />} />
      </Routes>
    </div>
  );
}

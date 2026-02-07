export default function Hero() {

  const scrollEvents = () => {
    window.location.href="/events";
  };

  return (
    <div className="hero">
      <h1>Make Every Event Joyful ✨</h1>
      <p>Wedding • Birthday • Reception • Friends Party</p>

      <button onClick={scrollEvents}>Explore Events</button>
    </div>
  );
}

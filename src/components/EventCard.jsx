export default function EventCard({ data, open }) {
  return (
    <div
      className="eventCard"
      style={{ backgroundImage: `url(${data.img})` }}
    >
      <div className="overlay">
        <h3>{data.title}</h3>
        <p>{data.place}</p>
        <button onClick={open}>Register</button>
      </div>
    </div>
  );
}

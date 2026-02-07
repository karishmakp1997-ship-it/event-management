import { useState } from "react";
import EventCard from "./EventCard";
import RegisterModal from "./RegisterModal";

const eventData = [
 {
  title:"Birthday Party",
  place:"Chennai",
  img:"https://images.unsplash.com/photo-1530103862676-de8c9debad1d"
 },
 {
  title:"Wedding Event",
  place:"Coimbatore",
  img:"https://images.unsplash.com/photo-1519741497674-611481863552"
 },
 {
  title:"Reception Night",
  place:"Madurai",
  img:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3"
 },
 {
  title:"Friends Party",
  place:"Bangalore",
  img:"https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
 },
 {
  title:"Music Festival",
  place:"Hyderabad",
  img:"https://images.unsplash.com/photo-1506157786151-b8491531f063"
 },
 {
  title:"Tech Conference",
  place:"Chennai",
  img:"https://images.unsplash.com/photo-1540575467063-178a50c2df87"
 }
];

export default function Events(){

 const [search,setSearch]=useState("");
 const [selected,setSelected]=useState(null);

 const filtered = eventData.filter(e =>
  e.title.toLowerCase().includes(search.toLowerCase())
 );

 return(
  <div className="events">
    <h2>Upcoming Events</h2>

    <input
      className="search"
      placeholder="Search events..."
      onChange={(e)=>setSearch(e.target.value)}
    />

    <div className="eventGrid">
      {filtered.map((e,i)=>(
        <EventCard key={i} data={e} open={()=>setSelected(e)} />
      ))}
    </div>

    {selected && (
      <RegisterModal
        data={selected}
        close={()=>setSelected(null)}
      />
    )}
  </div>
 )
}

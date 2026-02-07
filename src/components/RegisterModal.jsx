export default function RegisterModal({data,close}){

  return(
    <div className="modalOverlay">
      <div className="modal">
        <h2>{data.title}</h2>
        <p>Contact Number: +91 9876543210</p>
        <p>WhatsApp: wa.me/919876543210</p>

        <button className="closeBtn" onClick={close}>Close</button>
      </div>
    </div>
  )
}

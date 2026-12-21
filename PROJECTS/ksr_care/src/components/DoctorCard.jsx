import './DoctorCard.css'
import { getInitials, formatRupees } from "../utils/format.js";
import Avatar from './Avatar';
import { useState } from 'react';
import SlotPicker from './SlotPicker.jsx';


function handleClick(){
    console.log("book appointmenet clicked")
}

// function DoctorCard(props) { // props = {"name": "Dr. Asha Rao"}
function DoctorCard({doctor, onBooked}) {

    const {name, speciality, qualification, fee, availableToday, rating} = doctor; // destructuring the data
    const [isSaved, setIsSaved] = useState(false);

    return (
        <>
        
        <article className="doctor-card">
            <div className="doctor-top">
                <Avatar name={name}/>
                <div>
                    <h3>{name}</h3>
                    <p className="doctor-speicalty">{speciality}</p>
                    <p className="doctor-metadata">{qualification}</p>
                </div>
                <div className="doctor-row">
                    <span className="doctor-fee">{formatRupees(fee)} consulation</span>
                <p>{rating ? `* ${rating} rating` : "New to KSR Care" }</p>
                </div>
                { availableToday &&
                <div className="doctor-actions">
                  
                    <button type="button" onClick={handleClick} className="btn"> 
                        Book Appointment
                    </button>
                    <button type='button' className={isSaved ? "btn btn-outline is-active" : "btn btn-outline"}
                    aria-pressed={isSaved}
                    onClick={() => setIsSaved(!isSaved)}
                    >{isSaved ? "Saved" : "Save"}</button>
                    
                </div>
                }
            </div>

            <SlotPicker id={doctor.id} doctorName={name} slots={doctor.slots || []} bookedSlots={doctor.bookedSlots || []} onBooked={onBooked}/>
        </article>
        </>

    )
}

export default DoctorCard;
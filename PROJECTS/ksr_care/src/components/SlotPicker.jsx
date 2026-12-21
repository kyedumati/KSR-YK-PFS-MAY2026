import { useState } from "react"
import BookingForm from "./BookinForm";


function SlotPicker({ id, doctorName, slots, bookedSlots, onBooked}) {
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [isConfirmed, setIsConfirmed] = useState(false);

    if (isConfirmed) {
        return <BookingForm doctorId={id} doctorName={doctorName} slot={selectedSlot}
        onCancel={() => setIsConfirmed(false)}
        onBooked={onBooked} />
    }

    return (
        <div className="slot-picker">
            <h4>Pick a time slot</h4>
            <div className="slots">
                { slots.map((slot) => (

                    <button key={slot} type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={ slot == selectedSlot ? "slot is-selected" : "slot"}
                        disabled={bookedSlots.includes(slot)}>{slot}</button>

                ))
                }
            </div>
            <button type="button" className="btn btn-primary"
                disabled={selectedSlot === null}
                onClick={() => setIsConfirmed(true)} >
                    {selectedSlot ? `Confirm ${selectedSlot}` : "Select Time"}
            </button>
        </div>
    )
}

export default SlotPicker;

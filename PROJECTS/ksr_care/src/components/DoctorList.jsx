import DoctorCard from "./DoctorCard";
import EmptyState from "./EmptyState";
import './DoctorList.css'


function DoctorList({doctors, onBooked}) {
    if (doctors.length == 0) {
        return <EmptyState title="No Doctors Found">Try another specialty</EmptyState>
    }
    return (
        <div className="doctor-grid">
            {  
                doctors.map((doctor) => (
                    
                    <DoctorCard key={doctor.id} doctor={doctor} onBooked={onBooked}/>
                ))
            }
        </div>
    )
}

export default DoctorList;

import { useParams } from "react-router";


function DoctorsPage({ appointments, onBook}) {

    const { doctorId } = useParams();


    return (
        <>
            <div class="doctors-page">
                <h2>The doctor that you are seeing is {doctorId}</h2>
            </div>
        </>
    )

}

export default DoctorsPage;
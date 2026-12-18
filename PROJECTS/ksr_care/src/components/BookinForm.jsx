import { validateBooking } from "../utils/bookformvalidate";


const initialValues = {
    fullName : "",
    phone : "",
    age: "",
    visitType: "first",
    reason: "",
    consent: false
}


function BookingForm({ doctorName, slot, onCancel}) {

    const [values, setValues] = useState(initialValues);

    
    
    function handleChange(event) {
        const { name, type, value, checked } = event.target;
        setValues({...values, [name]: type=== "checkbox" ? checked : value})
    }

    function handleSubmit(event) {
        event.preventDefault();

        const errors = validateBooking(values);

        if(Object.keys(errors).length > 0) {
            return;
        }

    }


    return (
        <form className="booking-form" onSubmit={handleSubmit} >
            <h4>Patient details for doctor {doctorName} and {slot}</h4>

            <input id="full-name" name="fullName" type="text" value={values.fullName} onChange={handleChange}></input>
            

        </form>
    )

}
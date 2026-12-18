import { useState } from "react";



function NameInput() {

    // const [fullName, setFullName] = useState("");
    
   
    // a form with six fields could use six useState and call six handlers, how can tied all of them to keep the form data in one one object
    // question is how to change one property of an object in state
    const [values, setValues] = useState({ fullName: "", phone: ""});

    function handleChange(event) {
        const { name, value } = event.target;
        setValues({...values, [name]: value});
    }

    // values.fullName ="kasi yedumati" // react doesnt notice, 

    // setValues({...values, fullName: "Kasi Yedumati"}) // a new object with one property changed

    return (
        <div className="playground">
            <label htmlFor="full-name"> Full Name</label>
            <input type="text" name="fullName" id="full-name" value={values.fullName} onChange={handleChange}/>

            <label htmlFor="phone">Phone Number:</label>
            <input type="text" id="phone" name="phone" value={values.phone} onChange={handleChange}/> 

            <p>Hello, {values.fullName || "stranger"}! Welcome to KSR care</p>
            <br/>
            <p>Your mobile number is: {values.phone}</p>
        </div>

    )

}

export default NameInput;
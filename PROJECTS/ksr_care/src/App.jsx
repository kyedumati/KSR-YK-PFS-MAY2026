import { useState } from 'react'
import './App.css'
import Hero from './components/Hero';
import Header from './components/Header';
import DoctorCard from './components/DoctorCard';
import Footer from './components/Footer';
import doctors from './data/doctors';
import DoctorList from './components/DoctorList';
import Counter from './components/playground/Counter';
import SpecialityFilter from './components/SpecialityFilter';
import NameInput from './components/playground/NameInput';


const specialities = ["All", ...new Set(doctors.map((doctor) => doctor.speciality))];


function App() { // it is a component its alwywas starts with capital letter
  // <main className="container"> // looks like HTML, but actually its JSX, note className not class
  
  // const specialty = "Cardiologist";
  // const specialty = "All";
  const [specialty, setSpecialty] = useState("All");

 
  const filteredDoctors = specialty == "All" ? doctors : doctors.filter((doctor) => doctor.speciality == specialty);


  return (
    <>
          <Header/>
          <main className='container'>
            <Counter/>
            <Hero city= "Hyderabad" doctorCount={doctors.length}/>
            <section className='section'>
              <NameInput/>
              
              <SpecialityFilter specialities={specialities} selected={specialty} onSelect={setSpecialty}/>

              <div className='section-head'>
                  <h2>These are our available doctors</h2>
                  <p>{filteredDoctors.length} of {doctors.length} doctors</p>
              </div>
              <DoctorList doctors={filteredDoctors}/>
            </section>

          </main>
          <Footer/>
      </>
     );  // it is going to be shown or render to user page
}

export default App // makes the component avaialble to main.jsx

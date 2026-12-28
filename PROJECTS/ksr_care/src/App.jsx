import { useEffect, useState } from 'react'
import './App.css'
import Hero from './components/Hero';
import Header from './components/Header';
import Footer from './components/Footer';
import DoctorList from './components/DoctorList';
import Counter from './components/playground/Counter';
import SpecialityFilter from './components/SpecialityFilter';
import NameInput from './components/playground/NameInput';
import { fetchDoctors } from './apiClient';
import CreatableSelect from "react-select/creatable";
import HomePage from './components/HomePage';
import DoctorsPage from './components/DoctorsPage';

/*
function App() { // it is a component its alwywas starts with capital letter
  // <main className="container"> // looks like HTML, but actually its JSX, note className not class
  
  // const specialty = "Cardiologist";
  // const specialty = "All";
  const [specialty, setSpecialty] = useState("All");
  const [allDoctors, setAllDoctors] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const specialities = ["All", ...new Set(allDoctors.map((doctor) => doctor.speciality))];



  async function loadDoctors(selectedSpeciality, { showLoader = true } = {}) {
    if (showLoader) {
      setLoading(true);
    }
    setError("");
    try {
      const all = await fetchDoctors();
      setAllDoctors(all);
      if (!selectedSpeciality || selectedSpeciality === "All") {
        setDoctors(all);
      } else {
        const filtered = await fetchDoctors(selectedSpeciality);
        setDoctors(filtered);
      }
    } catch (err) {
      setError(err.message || "Could not load doctors");
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDoctors(specialty);
  }, [specialty]);

  return (
    <>
          <Header/>
          <main className='container'>
            <Counter/>
            <Hero city= "Hyderabad" doctorCount={allDoctors.length}/>
            <section className='section'>
              <NameInput/>
                <CreatableSelect options={[specialities]}
              onChange={(selected) => console.log(selected)}
              placeholder="Select or enter speiciality manually"
              />
              <SpecialityFilter specialities={specialities} selected={specialty} onSelect={setSpecialty}/>

              <div className='section-head'>
                  <h2>These are our available doctors</h2>
                  <p>{doctors.length} of {allDoctors.length} doctors</p>
              </div>
              {loading && <p className="status-banner">Loading doctors...</p>}
              {error && <p className="status-banner status-error">{error}</p>}
              {!loading && !error && (
                <DoctorList doctors={doctors} onBooked={() => loadDoctors(specialty, { showLoader: false })}/>
              )}
            </section>

          </main>
          <Footer/>
      </>
     );  // it is going to be shown or render to user page
}

export default App // makes the component avaialble to main.jsx
*/


import { Routes, Route } from "react-router";
import AppointmentsPage from './components/AppointmentsPage';
import Layout from './components/Layout';

function App() {
  return (
    <Routes>
       <Route element={<Layout/>} >
            <Route path='/' element={<HomePage/>} />
            <Route path='/appointments' element={<AppointmentsPage/>} />
            <Route path='/doctors/:doctorId' element= { <DoctorsPage/>} />
        </Route>
    </Routes>

  )
}

export default App ;

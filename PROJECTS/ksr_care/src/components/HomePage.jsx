import { useEffect, useState } from 'react'
import Hero from './Hero';
import Header from './Header';
import Footer from './Footer';
import DoctorList from './DoctorList';
import Counter from './playground/Counter';
import SpecialityFilter from './SpecialityFilter';
import NameInput from './playground/NameInput';
import { fetchDoctors } from '../apiClient';
import CreatableSelect from "react-select/creatable";
import { useSearchParams } from 'react-router';

function HomePage() {

    const [searchParams, setSearchParams] = useSearchParams();

    const query = searchParams.get("q") ?? ""; // abc=123&specialty=cardiologist
    const [specialty, setSpecialty] = useState(searchParams.get("specialty")) ?? useState("All");

    console.log("Speciality coming from query params:", specialty)

    

    // const [specialty, setSpecialty] = useState("All");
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
        </>
    )
}

export default HomePage;
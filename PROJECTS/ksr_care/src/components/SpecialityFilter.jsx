
function SpecialityFilter({specialities, selected, onSelect}) { // speciality --> array of strings , selected which button is active, onselect want to call when a button is clicked
    return (
        // <div className="chips" role="group" area-label="Filter by speciality">
        //     {
        //         specialities.map((speciality) =>(
        //             <button key={speciality} type="button" className={speciality == selected ? "chip is-active": "chip"}
        //             area-pressed = {speciality == selected}
        //             onClick={() => onSelect(speciality)}
        //             >{speciality}</button>
        //         ))
        //     }
            
        // </div>

        <div className="speciality-filter">
            <select id="speciality" value={selected} onChange={(e) => onSelect(e.target.value)}>
            {specialities.map((speciality) => (
                    <option key={speciality} value={speciality}>{speciality}</option>
                ))}
            </select>
        </div>
    );
}

export default SpecialityFilter;
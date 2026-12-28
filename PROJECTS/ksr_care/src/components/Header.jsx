import { Link, NavLink } from "react-router";

function Header() {

    return (

        <header className="site-header">
            <div className="container header-inner">
                <Link className="brand" to="/">
                    KSR Care
                </Link>
                <nav className="site-nav">
                    <NavLink to="/">Find Doctors</NavLink>
                    <NavLink to="/appointments">My Appointments</NavLink>
                    <NavLink to="/login">Log In</NavLink>
                </nav>
            </div>
        </header>

    )
}

export default Header;
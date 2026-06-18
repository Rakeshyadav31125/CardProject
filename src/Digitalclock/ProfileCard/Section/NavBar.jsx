import { Link } from "react-router-dom"

function NavBar(){

    return(
        <div className="d-flex justify-content-evenly mb-4">
            <Link className="btn btn-success" to="/path1">DigitalClock</Link>
            <Link className="btn btn-primary" to="/path2">ProfileCard</Link>
        </div>

    )
}
export default NavBar;
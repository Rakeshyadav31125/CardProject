import { Link } from "react-router-dom"

function NavBar(){

    return(
        <div className="d-flex justify-content-evenly mb-4" >
            <Link className="btn btn-warning" to="/path1">DigitalClock</Link>
            <Link className="btn btn-danger" to="/path2">ProfileCard</Link>
            <Link className="btn btn-success" to="/path3">Ratingstar</Link>
            <Link className="btn btn-primary" to="/path4">ExpenseTracker</Link>
            
        </div>

    )
}
export default NavBar;
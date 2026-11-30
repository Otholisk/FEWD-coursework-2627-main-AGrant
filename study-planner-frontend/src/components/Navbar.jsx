import {useContext} from "react";
import {useNavigate} from "react-router-dom";
import {AuthContext} from "../context/AuthContext.jsx";

const Navbar =() => {
	const {logout} = useContext(AuthContext);
	const navigate = useNavigate();

	const handleLogout =() => {
		logout();
		navigate("/")
	};

	return (
		<nav className={"navbar"}>
			<div className={"navbar-brand"}>
				Student Study Planner
			</div>

			<div className={"navbar-links"}>
				<button onClick={() => navigate("/dashboard")}>Dashboard</button>
				<button onClick={handleLogout}>Logout</button>
			</div>
		</nav>
	);
};

export default Navbar;
import { NavLink } from "react-router-dom"

export default function Navbar(){
  return(
    <nav>
      <div className="logo">
        <img src="https://i.pinimg.com/736x/5a/0a/18/5a0a18352e8e2efeddc852a4dcbd42c5.jpg"/>
      </div>

      <div className="menu">
        <NavLink to="/" className={({isActive}) => `nav-btn ${isActive ? 'active' : ''}`}>Home</NavLink>
        <NavLink to="/detail" className={({isActive}) => `nav-btn ${isActive ? 'active' : ''}`}>Detail</NavLink>
      </div>
    </nav>
  )
}

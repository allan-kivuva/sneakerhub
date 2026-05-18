import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-black text-white flex justify-between p-5">
      <NavLink to="/">Home</NavLink>

      <NavLink to="/shop">Shop</NavLink>

      <NavLink to="/admin">Admin Portal</NavLink>
    </nav>
  )
}

export default Navbar
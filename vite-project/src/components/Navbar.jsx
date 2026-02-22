import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-brand">Student Portal</div>
      <div className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} 
          end
        >
          Home
        </NavLink>
        <NavLink 
          to="/students" 
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Students
        </NavLink>
        <NavLink 
          to="/add" 
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Add Student
        </NavLink>
        <NavLink 
          to="/counter" 
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          Counter
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;

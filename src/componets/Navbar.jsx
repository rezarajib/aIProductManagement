// src/components/Navbar.jsx
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
    const navLinkStyles = ({ isActive }) => 
        `px-4 py-2 rounded-lg transition-all font-semibold ${
            isActive ? "bg-primary text-white shadow-md" : "hover:bg-base-200 text-base-content/70"
        }`;

    return (
        <div className="navbar bg-base-100/80 backdrop-blur-md sticky top-0 z-50 border-b border-base-200 px-4 md:px-12">
            <div className="navbar-start">
                <Link to="/" className="text-2xl font-black tracking-tighter">
                    REZA<span className="text-primary">.AI</span>
                </Link>
            </div>
            
            <div className="navbar-center hidden lg:flex">
                <ul className="flex gap-2 list-none"> {/* list-none পয়েন্ট দূর করবে */}
                    <li><NavLink to="/" className={navLinkStyles}>Home</NavLink></li>
                    <li><NavLink to="/ai-prototype" className={navLinkStyles}>AI Prototype</NavLink></li>
                    <li><NavLink to="/qa-dashboard" className={navLinkStyles}>QA Dashboard</NavLink></li>
                    <li><NavLink to="/about" className={navLinkStyles}>About Me</NavLink></li>
                </ul>
            </div>

            <div className="navbar-end">
                <a href="mailto:rajib35-1830@diu.edu.bd" className="btn btn-outline btn-primary btn-sm rounded-lg font-bold">
                    Hire Me
                </a>
            </div>
        </div>
    );
};

export default Navbar;
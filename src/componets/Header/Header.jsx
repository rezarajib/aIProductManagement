import React from 'react';
import { Link, NavLink } from "react-router-dom";

const Header = () => {
    // অ্যাক্টিভ লিঙ্কের জন্য একটি ক্লিন এবং স্ট্যান্ডার্ড স্টাইল ফাংশন
    const navLinkStyles = ({ isActive }) => 
        `px-4 py-2 rounded-xl transition-all duration-300 font-bold tracking-wide ${
            isActive 
            ? "bg-primary text-white shadow-lg shadow-primary/30" 
            : "hover:bg-base-200 text-base-content/70 hover:text-primary"
        }`;

    const links = <>
        <li><NavLink to="/" className={navLinkStyles}>Home</NavLink></li>
        <li><NavLink to="/ai-prototype" className={navLinkStyles}>AI Prototype</NavLink></li>
        <li><NavLink to="/qa-dashboard" className={navLinkStyles}>QA Dashboard</NavLink></li>
        <li><NavLink to="/about" className={navLinkStyles}>About Me</NavLink></li>
    </>

    return (
        <header className="navbar bg-base-100/90 backdrop-blur-md border-b border-base-200 shadow-sm px-4 md:px-12 sticky top-0 z-50">
            {/* মোবাইল এবং ব্র্যান্ড লোগো সেকশন */}
            <div className="navbar-start">
                <div className="dropdown">
                    <label tabIndex={0} className="btn btn-ghost lg:hidden p-0 mr-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </label>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-4 shadow-2xl bg-base-100 rounded-2xl w-64 border border-base-200 gap-2">
                        {links}
                    </ul>
                </div>
                
                {/* প্রফেশনাল টেক্সট লোগো */}
                <Link to="/" className="flex items-center gap-1 group">
                    <span className="text-2xl font-black tracking-tighter transition-all group-hover:tracking-normal">
                        REZA<span className="text-primary font-extrabold">.AI</span>
                    </span>
                </Link>
            </div>

            {/* ডেস্কটপ মেনু (মাঝখানে) */}
            <div className="navbar-center hidden lg:flex">
                <ul className="flex items-center gap-2 list-none p-0">
                    {links}
                </ul>
            </div>

            {/* এন্ড সেকশন (Hire Me বাটন) */}
            <div className="navbar-end">
                <a 
                    href="mailto:rajib35-1830@diu.edu.bd" 
                    className="btn btn-primary btn-sm md:btn-md rounded-full px-6 shadow-md hover:scale-105 active:scale-95 transition-all normal-case font-bold"
                >
                    Hire Me
                </a>
            </div>
        </header>
    );
};

export default Header;
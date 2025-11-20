import React from "react";
import { NavLink } from "react-router-dom";

export const Header = () => {
    return (
        <div className="container">
            <ul className="flex  gap-6 bg-blue-700 p-4 items-center justify-center">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "text-red-500" : "text-white"
                    }
                >
                    <li>Home</li>
                </NavLink>

                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        isActive ? "text-red-500" : "text-white"
                    }
                >
                    <li>About</li>
                </NavLink>

                <NavLink
                    to="/contact"
                    className={({ isActive }) =>
                        isActive ? "text-red-500" : "text-white"
                    }
                >
                    <li>Contact</li>
                </NavLink>

                <NavLink
                    to="/blog"
                    className={({ isActive }) =>
                        isActive ? "text-red-500" : "text-white"
                    }
                >
                    <li>Blog</li>
                </NavLink>
            </ul>
        </div>
    );
};

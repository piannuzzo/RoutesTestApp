import React from "react"
import { NavLink, Outlet } from "react-router-dom"

import styles from './AppLayout.module.scss'
import coastalTheme from '../coastal-nav.module.scss'

export type NavItem = {
    end?: boolean;
    label: string;
    to: string;
}

const navItems: NavItem[] = [
        { to: "/", label: "Dashboard", end: true },
        { to: "/projects", label: "Projects" },
        { to: "/settings", label: "Settings" }
    ]

const AppLayout: React.FC = () => {
    return (
        <div className={styles.app}>
            <header className={coastalTheme.coastalHeader}>
                <span className={coastalTheme.coastalBrand}>MyApp</span>
                <nav className={coastalTheme.coastalTopnav} aria-label="Primary">
                    <ul>
                        {navItems.map((item) =>
                            <li key={item.to}>
                                <NavLink
                                    className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}
                                    end={item.end}
                                    to={item.to}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        )}
                    </ul>
                </nav>
            </header>
            <Outlet />
        </div>
    )
}

export default AppLayout
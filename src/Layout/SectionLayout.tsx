import React from "react"
import { NavLink, Outlet, useLocation } from "react-router-dom"

import { type NavItem } from "./AppLayout"

import styles from './SectionLayout.module.scss'
import coastalTheme from '../coastal-nav.module.scss'

const SectionLayout: React.FC = () => {

    const leftNavItems: Record<string, { label: string; items: NavItem[] }> = {
    "": {
        label: "Dashboard",
        items: [
        { to: "/", label: "Overview", end: true },
        { to: "/activity", label: "Activity" },
        { to: "/reports", label: "Reports" },
        ],
    },
    projects: {
        label: "Projects",
        items: [
        { to: "/projects", label: "All projects", end: true },
        { to: "/projects/active", label: "Active" },
        { to: "/projects/archived", label: "Archived" },
        ],
    },
    settings: {
        label: "Settings",
        items: [
        { to: "/settings", label: "General", end: true },
        { to: "/settings/profile", label: "Profile" },
        { to: "/settings/billing", label: "Billing" },
        ],
    },
    };

    // Active links get a yellow background and bold text.
    // const navLinkStyle = ({ isActive }: { isActive: boolean }): CSSProperties => ({
    //     display: "block",
    //     padding: "6px 10px",
    //     marginBottom: 4,
    //     borderRadius: 4,
    //     textDecoration: "none",
    //     color: "#222",
    //     background: isActive ? "#ffe066" : "#f1f1f1",
    //     fontWeight: isActive ? 700 : 400,
    // });

    const { pathname } = useLocation();
    const section = pathname.split("/")[1] ?? "";   // "/projects/active" → "projects"
    const navItem = leftNavItems[section] ?? leftNavItems[""];

    return (
        <div className={styles.body}>
            <nav aria-label="Dashboard" className={coastalTheme.coastalSubnav}>
                <ul>
                    {navItem.items.map((item) => (
                        <li key={item.to}>
                            <NavLink
                                end={item.end}
                                to={item.to}
                                // style={navLinkStyle}
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <main id="main" tabIndex={-1} className={styles.main}>
                <Outlet />
            </main>
        </div>
    )
}

export default SectionLayout

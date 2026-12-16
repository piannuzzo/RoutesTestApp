import React from "react"
import { NavLink } from "react-router-dom"

const PageNotFound: React.FC = () => {
    return (
        <>
            <h1>Page Not Found</h1>
            <div>
                <NavLink to="/" title="foo">
                    Go to Home Page
                </NavLink>
            </div>
        </>
    )
}

export default PageNotFound

import React from 'react'
import { NavLink } from 'react-router'

const register = () => {
  return (
    <div>
        <h1>Register</h1>  
        <NavLink to="/register" className="btn btn-info">GO TO REGISTER PAGE</NavLink>
            
    </div>
  )
}

export default register
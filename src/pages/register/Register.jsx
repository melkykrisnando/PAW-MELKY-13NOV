import React from 'react'
import { NavLink } from 'react-router'
import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import registerSchema from './schemas/register-schemas'

const register = () => {

  const {
    register, 
    handleSubmit, 
    formState: { errors }
  } = useForm({
    resolver : zodResolver(registerSchema)
  })

  return (
    <div className='flex w-full items-center justify-center'>
        <div className="card card-border card-md min-w-md">
          <div className="card-body">
            <h2 className="card-title">Welcome</h2>
            <p>Fill the form down below</p>

            <form onSubmit={handleSubmit(console.log)} className='space-y-2'>
              <label className="floating-label">
                <span>Full Name</span>
                <input type="text" 
                placeholder="Write Your Name" 
                className="input input-md" 
                {...register('name')} />
              </label>

              <label className="floating-label">
                <span>Email</span>
                <input type="text" 
                placeholder="Write Your Email" 
                className="input input-md" />
              </label>

              <label className="floating-label">
                <span>Password</span>
                <input type="text" 
                placeholder="Write Your Password" 
                className="input input-md" />
              </label>

              <button type="submit" className="btn btn-primary">
                Register
              </button>
            </form> 
          </div>
        </div>
    </div>
  )
}

export default register
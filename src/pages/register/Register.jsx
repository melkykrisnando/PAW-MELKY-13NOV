import React from 'react'
import { NavLink, useNavigate } from 'react-router'
import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import registerSchema from './schemas/register-schemas'
import { useState } from 'react'
import http from '../../utils/http'


const Register = () => {
  const navigate = useNavigate()
  const [isSubmit, setIsSubmit] = useState(false)
  const {
    register, 
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm({
    resolver : zodResolver(registerSchema)
  })
  
  const onSubmit = async (data) => {
    setIsSubmit(true)
    console.log(data)

    try{
      const response = await http.post("/register", {
        name: data.name,
        email: data.email,
        password: data.password
      })

      if(response.status === 201){
        navigate("/login")
      }

      console.log(response.data)
    }catch(error){
      console.error(error)

      const apiErrors = error.response?.data?.errors

      if(apiErrors) {
        for(const field in apiErrors) {
          setError(field, {
            message : apiErrors[field]
          })
        }

        return
      }
    }finally{
      setIsSubmit(false)
    }
  }

  return (
    <div className='flex w-full items-center justify-center'>
        <div className="card card-border card-md min-w-md">
          <div className="card-body">
            <h2 className="card-title">Welcome</h2>
            <p>Fill the form down below</p>

            <form onSubmit={handleSubmit(onSubmit)} className='space-y-2'>
              <label className="floating-label flex flex-col">
                <span>Full Name</span>
                <input type="text" 
                placeholder="Write Your Name" 
                className="input input-md" 
                {...register('name')} 
                />
                {
                errors.name && (
                  <p className='text-error'>{errors.name.message}</p>
                )
              }
              </label>
              

              <label className="floating-label flex flex-col">
                <span>Email</span>
                <input type="email" 
                placeholder="Write Your Email" 
                className="input input-md" 
                {...register('email')} />
                {
                errors.email && (
                  <p className='text-error'>{errors.email.message}</p>
                )
              }
              </label>

              <label className="floating-label flex flex-col">
                <span>Password</span>
                <input type="password" 
                placeholder="Write Your Password" 
                className="input input-md" 
                {...register('password')} />
                {
                errors.password && (
                  <p className='text-error'>{errors.password.message}</p>
                )
              }
              </label>

              <button type="submit" 
                className="btn btn-primary"
                disabled={isSubmit}
                >
                {
                  isSubmit ? <span className="loading loading-spinner loading-xl"></span> : "Buat Akun"
                }
              </button>

              <button type="reset" 
              className="btn btn-outline">
                Reset
              </button>
            </form> 
          </div>
        </div>
    </div>
  )
}

export default Register
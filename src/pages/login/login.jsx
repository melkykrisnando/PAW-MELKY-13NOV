import React from 'react'
import { NavLink, useNavigate } from 'react-router'

import { useForm } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import loginSchema from './schemas/login-schemas'
import { useState } from 'react'
import http from '../../utils/http'

const Login = () => {
  const navigate = useNavigate()
  const [isSubmit, setIsSubmit] = useState(false)
  const {
    register, 
    handleSubmit, 
    setError,
    formState: { errors }
  } = useForm({
    resolver : zodResolver(loginSchema)
  })
  
  const onSubmit = async (data) => {
    setIsSubmit(true)
    console.log(data)

    await new Promise((resolve) => setTimeout(resolve, 5000))

    setIsSubmit(false)
  

  try{
      const response = await http.post("/login", {
        email: data.email,
        password: data.password
      })

      if(response.status === 200){
        localStorage.setItem("paw2-auth", response.data.data?.access_token)
        //paw2-user
        localStorage.setItem("paw2-user", JSON.stringify(response.data.data?.user))

        navigate("/home")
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
                <span>Your Email</span>
                <input type="email" 
                placeholder="Write Your Email" 
                className="input input-md" 
                {...register('email')} 
                />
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
                  isSubmit ? <span className="loading loading-spinner loading-xl"></span> : "Login"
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

export default Login
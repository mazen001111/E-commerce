import axios from 'axios';
import { Field, Formik, Form, ErrorMessage } from 'formik'
import React, { useEffect } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'
import * as Yup from 'yup';

export default function Register() {
  const nav = useNavigate()
  useEffect(() => {
    let Token = localStorage.getItem("Token") || sessionStorage.getItem("Token")
    if (Token)
      nav("/")
  }, [])

  const handleSubmit = (values) => {
    let domain = 'http://82.112.241.233:1993';
    let endPoint = '/api/auth/local/register'
    let url = domain + endPoint;

    axios.post(url, values)
      .then((res) => {
        let Token = res.data.jwt;
        sessionStorage.setItem("Token", Token)
        toast.success("Register success")
        nav("/")
      }).catch((err) => {
        toast.error(err.response.data.error.message)
      })
  }
  const validate = Yup.object({
    username: Yup.string().required(),
    email: Yup.string().email().required(),
    password: Yup.string().required()
  })

  return (
    <div className='w-full bg-grey-950 h-dvh flex items-center justify-center'>
      <Formik onSubmit={handleSubmit} initialValues={{ email: "", username: "", password: "" }} validationSchema={validate} >
        <Form className='w-[400px]  bg-gray-900 flex flex-col justify-between rounded-2xl p-3 gap-5'>
          <h1>Register</h1>
          <Field name="username" className="input w-full" placeholder="Enter your username" />
          <ErrorMessage name='username' className='text-error' component={"p"} />
          <Field name="email" className="input w-full" placeholder="Enter your email" />
          <ErrorMessage name='email' className='text-error' component={"p"} />
          <Field name="password" className="input w-full" placeholder="Enter your password" />
          <ErrorMessage name='password' className='text-error' component={"p"} />
          <button type='submit' className='btn btn-success' >Register</button>
          <button onClick={() => nav("/Login")} className='btn btn-primary' >Already have account , Back to Login</button>
        </Form>
      </Formik>
    </div>
  )
}

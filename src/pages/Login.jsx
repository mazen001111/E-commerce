import axios from 'axios';
import { ErrorMessage, Field, Form, Formik } from 'formik'
import React, { useEffect } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
export default function Login() {

    const nav = useNavigate()
    useEffect(()=>{
        let Token=localStorage.getItem("Token")||sessionStorage.getItem("Token")
        if(Token)
            nav("/")
    },[])
    const handleSubmit = (values) => {
        let domain = 'http://82.112.241.233:1993';
        let endPoint = '/api/auth/local';
        let url = domain + endPoint;
        let info = { identifier: values.email, password: values.password }
        axios.post(url, info)
            .then((res) => {
                let Token = res.data.jwt;
                if (values.isChecked)
                    localStorage.setItem("Token", Token)
                else
                    sessionStorage.setItem("Token", Token)

                toast.success("Login succesfull")
                nav("/")

            }).catch((err) => {
                toast.error(err.response.data.error.message)
            })
    }
    const validate = Yup.object({
        email: Yup.string().email().required(),
        password: Yup.string().required()
    })
    return (
        <div className='w-full bg-grey-950 h-dvh flex items-center justify-center'>
            <Formik onSubmit={handleSubmit} initialValues={{ email: "", password: "", isChecked: false }} validationSchema={validate} >
                <Form className='w-[400px]  bg-gray-900 flex flex-col justify-between rounded-2xl p-3 gap-5'>
                    <h1>Login</h1>
                    <Field name="email" className="input w-full" placeholder="Enter your email" />
                    <ErrorMessage name='email' className='text-error' component={"p"} />
                    <Field name="password" className="input w-full" placeholder="Enter your password" />
                    <ErrorMessage name='password' className='text-error' component={"p"} />
                    <label className='flex flex-row gap-1.5'>
                        <Field className='checkbox checkbox-primary' name="isChecked" type="checkbox" />
                        remember me
                    </label>
                    <button type='submit' className='btn btn-primary' >Login</button>
                    <button onClick={() => nav("/Register")} className='btn btn-success' >Resgister</button>
                </Form>
            </Formik>
        </div>
    )
}

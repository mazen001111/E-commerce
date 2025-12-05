import axios from 'axios';
import React, { useEffect, useState } from 'react'

export default function MainPage() {
    let domain = 'http://82.112.241.233:1993';
    let endPoint = '/api/users/me';
    let url = domain + endPoint;
    const [user,setUer]=useState();
    useEffect(() => {
        let Token = localStorage.getItem("Token") || sessionStorage.getItem("Token")
        let bsmga = { headers: { Authorization: `Bearer ${Token}` } };
        axios.get(url, bsmga).then((res)=>{
          setUer(res.data)
          console.log(res)
        }).catch((err)=>{})
    }, [])
    return (
        <div>hi {user?.username}</div>
    )
}

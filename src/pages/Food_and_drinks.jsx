import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Food_and_drinks() {
  const [products, editProducts] = useState(null)
  let domain = "http://localhost:1337";
  let endPoint = "/api/phones?populate=*";
  let url = domain + endPoint;
  useEffect(() => {
    axios.get(url)
    .then((res) => {
      editProducts(res.data.data)
      console.log(res.data.data)
    })
    .catch((err) => {
      console.log(err.message)
    })
  }, [])

  return (
    <div className='grid grid-cols-3 gap-3'>
      {
        products?.map((el) =>{

         return (
            <div key={el.documentId} className="card bg-base-100 w-96 shadow-sm text-white">
              <figure className='w-[100%]'>
                <img  className='w-[100%]' src={domain+el.Cover.url} alt="Shoes" />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{el.phone_name}</h2>
                <p>Price : {el.Price} $</p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary">Buy Now</button>
                </div>
              </div>
            </div>
          )
        }
        )
      }
    </div>
  )
}

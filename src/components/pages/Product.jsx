import React, { useEffect, useState } from 'react'
import Container from '../Container'
import axios from 'axios'
import Image from '../image';

const Product = () => {

    let [data,setData] =useState([]);
   
    useEffect(()=>{

    async function viewData(){

         let productList =await axios.get("https://dummyjson.com/products/category/vehicle ");

     setData(productList.data.products)
    }

    viewData()

    },[])

  return (
    <>
    
    <section className='mt-30'>
        <Container>
          <div className="flex gap-x-5 ">
            {
                data.map((item)=>(
                    <div className="w-[32%] shadow-2xl px-5 py-3">
                        <Image imgSrc={item.thumbnail} imgAlt={"car"}/>
                        <h4>{item.brand}</h4>
                        <h3 className='text-3xl font-bold my-5'>{item.title}</h3>
                        <p className='line-clamp-3'>{item.description}</p>
                        <Image imgSrc={item.images[1]}/>
                       
                    </div>
                ))
            }
          </div>
        </Container>
    </section>
    
    </>
  )
}

export default Product
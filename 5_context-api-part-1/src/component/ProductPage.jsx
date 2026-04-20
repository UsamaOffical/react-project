import React, { useContext } from 'react'
import { UserContext } from '../context/UserContext'

function ProductPage() {

  const { data } = useContext(UserContext)
  console.log(data)
    
  return (
    <div className='w-full max-w-60 flex bg-black flex-col text-white mx-auto p-4 my-10'>
        <img src={data.imageUrl} alt="" className='w-full overflow-hidden object-cover'/>
        <div className='flex flex-col my-2'>
            <h3 className='text-base font-medium'>{data.productName}</h3>
            <p className='text-base font-medium'>{data.price}</p>
        </div>
      
    </div>
  )
}

export default ProductPage

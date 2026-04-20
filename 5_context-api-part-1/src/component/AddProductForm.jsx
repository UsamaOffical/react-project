import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { UserContext } from '../context/UserContext'

function AddProductForm() {
    const [productName, setProductName] = useState('')
    const [price, setPrice] = useState(0)
    const [imageUrl, setImageUrl] = useState('')
    const { setData } = useContext(UserContext)

    const addProduct = (e) => {
        e.preventDefault()
        setData({productName, price, imageUrl})
        setProductName('')
        setPrice('')
        setImageUrl('')
    }
  return (
    <form className='w-full max-w-md mx-auto items-center justify-center bg-black/40 p-10 my-10 flex flex-col space-y-3 rounded-md'>
        <div className='w-full p-2 bg-white rounded-md'>
            <input type="text" placeholder='Product Name' value={productName} onChange={(e) => setProductName(e.target.value)} className='outline-none px-2 '/>
        </div>
        <div className='w-full p-2 bg-white rounded-md '>
            <input type="text" placeholder='Price' value={price} onChange={(e) => setPrice(e.target.value)} className='outline-none px-2 '/>
        </div>
        <div className='w-full p-2 bg-white rounded-md'>
            <input type="text" placeholder='Image Url' value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className='outline-none px-2 '/>
        </div>
        <button onClick={addProduct}  className='w-full p-2 rounded-2 text-white bg-blue-600 rounded-md'><Link to={'/product'} >Add Product</Link></button>
      
    </form>
  )
}

export default AddProductForm

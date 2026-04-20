
import { Outlet } from 'react-router-dom'
import AddProductForm from './component/AddProductForm'
import UserContextProvider from './component/UserContextProvider'
import { useContext } from 'react'
import { UserContext } from './context/UserContext'

function App() {
  
  return (
   <>
    <UserContextProvider>
        <Outlet/>
        <AddProductForm/>
    </UserContextProvider>
   </>
  )
}

export default App


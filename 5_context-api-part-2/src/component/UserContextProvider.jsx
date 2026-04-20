import { useState } from "react"
import { UserContext } from "../context/UserContext"

const UserContextProvider = ({children}) => {

    const [data, setData] = useState({})
    const [isToggle, setIsToggle] = useState(false)

    return (
        <UserContext.Provider value={{data, setData, isToggle, setIsToggle}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider
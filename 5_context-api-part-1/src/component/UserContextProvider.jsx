import { useState } from "react"
import { UserContext } from "../context/UserContext"

const UserContextProvider = ({children}) => {

    const [data, setData] = useState({})

    return (
        <UserContext.Provider value={{data, setData}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider
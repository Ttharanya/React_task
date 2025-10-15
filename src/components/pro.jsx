import userContext from "./context"
import { useState } from "react"

function DetailProvider({children}) {
    const [submit, setSubmit] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    return (
        <userContext.Provider value={{submit,setSubmit,editIndex,setEditIndex}}>
            {children}
        </userContext.Provider>
    )
}

export default DetailProvider
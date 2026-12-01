import { useContext } from "react"
import { data, data1 } from "./CreateContext"

const UseContext = () => {
    const userName = useContext(data);
    const age = useContext(data1);
    return (
      <>
        <h1>My name is: {userName}, I'm {age} year old.</h1>
      </>
    )
}

export default UseContext
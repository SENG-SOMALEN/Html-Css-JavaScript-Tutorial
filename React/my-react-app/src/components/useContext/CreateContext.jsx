import { createContext } from "react"
import UseContext from "./UseContext"

export const data = createContext();
export const data1 = createContext();

const CreateContext = () => {
    const name = "Malen";
    const age = 12;
    return (
        <data.Provider value={name}>
            <data1.Provider value={age}>
                <UseContext/>
            </data1.Provider>
        </data.Provider>
    )
}

export default CreateContext
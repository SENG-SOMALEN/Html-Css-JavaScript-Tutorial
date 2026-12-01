import { useState, useEffect } from "react"

const InputValue = () => {
    const [name, setName] = useState("");
    useEffect(()=>{
        if (name !== "") {
            console.log(`User change to: ${name}`);
        }
        
    }, [name]);
    const handle = ()=> {
        setName("");
    }
    return (
        <article>
            <h1>Track input change🪸</h1>
            <span>Name: {name}</span>
            <input 
                type="text"
                value={name} 
                placeholder="Enter your name!"
                onChange={(even)=>setName(even.target.value)}/>
            <button onClick={handle}>change</button>
        </article>
    )
}

export default InputValue
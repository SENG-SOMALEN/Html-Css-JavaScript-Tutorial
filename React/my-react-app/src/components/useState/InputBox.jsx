import { useState } from "react"

const InputBox = () => {
    const [text, setText] = useState("");
    const textShow = (e)=> {
        const text = e.target.value;
        setText(text);
    }
    
    return (
        <div>
            <input onChange={textShow} type="text" placeholder="Enter text"/>
            <h1>HeLLo, {text}</h1>
        </div>
    )
}

export default InputBox
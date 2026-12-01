import { useState } from "react"

const ToggleButton = () => {
    const [isShown, setShown] = useState(true)

    const toggleButton = ()=> {
        setShown(isShown ? false : true)
    }
    const [massage, setMassage] = useState("Welcome to Toggle Button Component")
    
    const toggleMassage = ()=> {
        setMassage(massage ? "" : "Welcome to Toggle Button Component")
    }
    return (
        <div className="toggleButton">
            <h1>Toggle swich</h1>
            <h2>
                HeLLo {isShown && <span>React🫂</span>}
            </h2>
            <button onClick={toggleButton}>Click Button</button>

            <p style={{color: "blue"}}>{massage}</p>
            <button onClick={toggleMassage}>Toggle Massage</button>
        </div>
    )
}

export default ToggleButton
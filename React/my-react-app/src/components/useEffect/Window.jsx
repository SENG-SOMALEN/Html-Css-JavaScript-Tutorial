import React, { useEffect, useState } from 'react'

const Window = () => {

    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });
    useEffect(()=>{
    const handleSize = ()=> {
        setWindowSize({
            width: window.innerWidth,
            height: window.innerHeight
        })
    };
    window.addEventListener("resize", handleSize);
    handleSize();
    return ()=> {
        window.removeEventListener("resize", handleSize)
    }
    }, [])

  return (
    <article>
        <h1>Window Size tracker</h1>
        <p>
            Width: {windowSize.width}px
        </p>
        <p>
            Height: {windowSize.height}px
        </p>
    </article>
  )
}

export default Window
import { useState, useEffect } from "react"

// function format into (Hours:Minute:Secont)
const FormatTime = (totalSecont)=> {
  const hours = Math.floor(totalSecont / 3600);
  const minute = Math.floor((totalSecont % 3600) / 60);
  const second = totalSecont % 60;
  
  // use padStart (00:00:00)
  const pad = (number)=> String(number).padStart(2, "0");
  return `${pad(hours)}:${pad(minute)}:${pad(second)}`
};


const Countdown = () => {
  // useState value count
  const [second, setSecond] = useState(0);
  // useState start and stop of button
  const [isActive, setIsActive] = useState(false);

  useEffect(()=>{
    let interval = null;

    if (isActive) {
      // increase second every 1s
      interval = setInterval(()=>{
        setSecond(prevTotal=> prevTotal + 1);
      }, 1000);
    };

    // cleanUp function
    return ()=> {
      if (interval) {
        clearInterval(interval);
        console.log(`Time clean up at ${FormatTime(second)}`)
      }
    }
  }, [isActive]);
  
  // button Start nad stop 
  const handleStop = ()=> {
    setIsActive(false);
    alert(`Time is ${FormatTime(second)}`)
  };
  // button Reset
  const handleReset = ()=> {
    setSecond(0);
    setIsActive(false);
  };

  return (
    <article>
      <h1>Times Clean up⌛</h1>
      <span>**{FormatTime(second)}**</span>
      <button onClick={isActive? handleStop: ()=> setIsActive(true)}>
        {isActive? "stop":"start"}
      </button>
      <button onClick={handleReset}>Reset</button>
    </article>
  )
}

export default Countdown
import { useState, useEffect } from "react"

// fuction format time into form (hours:minute:second)
const FormatTime = (totalSecond)=> {
  const hours = Math.floor(totalSecond / 3600);
  const minute = Math.floor((totalSecond % 3600) / 60);
  const second = totalSecond % 60;

  // use padStart format (00:00:00)
  const pad = (number)=> String(number).padStart(2, "0"); 
  return `${pad(hours)}:${pad(minute)}:${pad(second)}`;
};

const TimerCleanUp = () => {
  // useState count
  const [count, setCount] = useState(0);
  // useState active button start(true) and stop(false)
  const [isActive, setIsActive] = useState(false);

  useEffect(()=>{

    let intervalID = 0;

    if (isActive) {
      intervalID = setInterval(()=>{
        setCount(prevCount => prevCount + 1);
      }, 1000);
    };

    // function clean up
    return ()=> {
      if (intervalID) {
        clearInterval(intervalID);
        console.log(`Time clean up at ${FormatTime(count)}`);
      };
    };
  }, [isActive]);

  // function button Reset
  const handleReset = ()=> {
    setCount(0);
    setIsActive(false);
  };

  // function button Stop and Start
  const handleActive = ()=> {
    setIsActive(false);
    alert(`Time is ${FormatTime(count)}`)
  };

  return (
    <article>
      <h1>Time clean up⏰</h1>
      <span>**{FormatTime(count)}**</span>
      <button onClick={isActive? handleActive: ()=> setIsActive(true)}>
        {isActive? "stop" : "start"}
      </button>
      <button onClick={handleReset}>Reset</button>
    </article>
  )
};

export default TimerCleanUp
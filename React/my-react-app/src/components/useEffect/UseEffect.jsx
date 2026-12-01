import { useState, useEffect } from "react";

const UseEffect = () => {
    const [count, setcount] = useState(0);

    useEffect(()=> {
        document.title = `You clicked ${count} times`;
        console.log(`You clicked ${count} times`);
    }, [count]);
    
  return (
    <article>
        <h3>useEffect with counter🔄️</h3>
        <p>Count: {count}</p>
        <button onClick={()=> setcount(count + 1)}>Click here</button>
    </article>
  )
}

export default UseEffect 
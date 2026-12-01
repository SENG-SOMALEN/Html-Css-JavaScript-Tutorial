import { useState, useEffect } from "react" 

const MousePosition = () => {
    const [x, setX] = useState(0);
    const [y, setY] = useState(0);

    const LogMousePosition = (even)=> {
        setX(even.clientX);
        setY(even.clientY);
    };

    useEffect(()=> {
        window.addEventListener("mousemove", LogMousePosition)
        return ()=> {
            window.removeEventListener("mousemove", LogMousePosition);
        }
    }, []);

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc' }}>
      <h3>លំហាត់ទី ៤: Mouse Position Tracker</h3>
      <p>
        សូមរំកិល Mouse លើ Component នេះ ឬលើ Browser Window!
      </p>
      <p>
        **កូអរដោណេ X (ផ្តេក):** <span>{x}</span>
      </p>
      <p>
        **កូអរដោណេ Y (បញ្ឈរ):** <span>{y}</span>
      </p>
    </div>
  )
};

export default MousePosition
import Child from "./Child"
import p1 from "../../assets/p1.png"
import p2 from "../../assets/p2.png"
const Paren = () => {
  return (
    <div>
        <Child name="John" age="32" imageSrc={p1}>
            <button>Click me</button>
        </Child>
        <Child name="son" txt="Good evening" imageSrc={p2}/>
    </div>
  )
}

export default Paren
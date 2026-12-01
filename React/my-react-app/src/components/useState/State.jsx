import { useState } from "react"

const State = () => {
    // Object with State
    const student = {
        name: "",
        age: "",
        job: ""
    }
    const [user, setUser] = useState(student);
    const handleChange = (e)=> {
        const newData = {...user, [e.target.name]: e.target.value};
        setUser(newData);
        
    }
    const handleUpdate = ()=> {
        alert(`
            name: ${user.name},
            age: ${user.age},
            job: ${user.job}
        `);
        setUser({name:"", age:"", job:""});
    }
  return (
    <div>
        <h1>Object wiht State</h1>
        <input type="text" placeholder="enter your name" value={user.name} name="name" onChange={handleChange}/>
        <input type="text" placeholder="enter your age" value={user.age} name="age" onChange={handleChange}/>
        <input type="text" placeholder="enter your job" value={user.job} name="job" onChange={handleChange}/>
        <button onClick={handleUpdate}>Save</button>
        <h2>User info:📊</h2>
        <p>Name: {user.name}</p>
        <p>Age: {user.age}</p>
        <p>Job: {user.job}</p>
    </div>
  )
}

export default State
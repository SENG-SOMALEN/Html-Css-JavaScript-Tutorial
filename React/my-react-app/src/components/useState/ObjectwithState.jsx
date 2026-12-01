import { useState } from "react";

const ObjectwithState = () => {

    const students =  { 
        job: "",
        name: "",
        age: ""
      };

    const [user , setUser] = useState(students);
    const handleChange = (e)=> {
        setUser({...user, [e.target.name]: e.target.value})
    }
    const handleUpdate = ()=> {
        alert(`
            name: ${user.name},
            age: ${user.age},
            job: ${user.job}`
        );
        setUser({name: "", age: "", job: ""});
    }
    return (

        <div>
            <h1>Object with State</h1>
            <input 
                onChange={handleChange}
                name="name"
                value={user.name}
                type="text" 
                placeholder="enter your name"/>
            <input 
                onChange={handleChange}
                name="age"
                value={user.age}
                type="name" 
                placeholder="enter your age"/>
            <input 
                onChange={handleChange}
                name="job"
                value={user.job}
                type="name" 
                placeholder="enter your job"/>
            <button onClick={handleUpdate}>Save</button>
            <h2>User Info:</h2>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>Job: {user.job}</p>
        </div>
    )
}

export default ObjectwithState
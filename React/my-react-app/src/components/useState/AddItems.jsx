import { useState } from "react";

const AddItems = () => {
    const arryData = ["Malen"]
    const [data, setData] = useState(arryData);
    const [value, setValue] = useState("");

    const uploadData = ()=> {
        const valueTxt = value.trim();
        if (valueTxt === "") {
            return alert("Please enter a value!");
        };
        if (data.includes(value)) {
            return alert("This item already exists!");
        }
        setValue("");
        setData([...data, valueTxt]);
    };

    const handleUpdate = (index)=> {
        const newData = [...data];
        const newVlue = prompt(newData[index]);
        if (newVlue && newVlue.trim() !== "") {
            newData[index] = newVlue.trim();
            setData(newData);
        }
    }
    const handleDelete = (index)=> {
        const newData = data.filter((element, indexItem)=> indexItem !== index);
        setData(newData);
    }
    const handleKeyenter = (e)=> {
        if (e.key === "Enter") {
            uploadData();
        }
    }
    return (
        <div>
            <h1>My arry data📊</h1>
            <div>
                {/* Re-render arry */}
                <ul>
                    {data.map((item, index)=> 
                    <li key={index}>{item}
                        <button onClick={()=> handleUpdate(index)}>Update</button>
                        <button onClick={()=> handleDelete(index)}>Delete</button>
                    </li>)}
                </ul>
            </div>
            <input 
                onChange={(e)=> setValue(e.target.value)} 
                value={value}
                onKeyDown={handleKeyenter} 
                type="text" 
                placeholder="Enter a value"/>
            <button onClick={uploadData}>Add value</button>
        </div>
    )
}

export default AddItems
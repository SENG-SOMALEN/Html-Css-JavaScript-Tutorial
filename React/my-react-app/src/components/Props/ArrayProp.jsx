import React from 'react'

const ArrayProp = () => {
    const fruitsArray = ["Apple", "Banana", "Cherry"]
  return (
    <div>
        <UserCard item={fruitsArray}/>
    </div>
  )
}

export default ArrayProp


// child Component
const UserCard = ({item})=> {
    return (
        <article>
            <h1>my Arry wiht props📈</h1>
            <ul>
                {item.map((fruite, index)=> <li key={index}>{fruite}</li>)}
            </ul>
        </article>
    )
}
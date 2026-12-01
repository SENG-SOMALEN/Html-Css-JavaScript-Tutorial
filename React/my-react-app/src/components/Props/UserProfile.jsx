import React from 'react'

const UserProfile = () => {
    const userObject = {
        name: "ah hong tix2",
        gender: "male",
        position: "FullStck Developer"
    }
  return (
    <div>
        <UserCard {...userObject}/>
    </div>
  )
}

export default UserProfile

// child Component
const UserCard = ({name, gender, position})=> {
    return (
        <article>
            <h1>My Object with Props</h1>
            <p>name: {name}</p>
            <p>gender: {gender}</p>
            <p>position: {position}</p>
        </article>
    )
}
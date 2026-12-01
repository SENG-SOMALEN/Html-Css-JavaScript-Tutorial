

const Child = ({imageSrc, name, age, children}) => {
    return (
        <article>
            <img src={imageSrc} alt="" />
            <h1>{name}</h1>
            <p>{age}</p>
            {children}
        </article>
    )
}

export default Child
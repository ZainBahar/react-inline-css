function Button(){
    const styles = {
        backgroundColor: "black",
        color: "teal",
        padding: "20px 50px",
        border: "2px solid teal",
        borderRadius: "15px",
        cursor: "pointer"
    }

    return (
        <button style={styles}>Click Me</button>
    )
}

export default Button
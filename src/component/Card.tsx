const Card = () => {
    // const name = "Sahan Dhanujaya"
    // const bio = "Software Engineer"

    const user = {
        name: "Sahan Dhanujaya",
        bio: "Software Engineer"
    }

    const handleClick = () => {
        alert("You clicked me!")
    }
    
    return (
        <div className="w-fit p-4 m-4 rounded font-bold shadow hover:bg-green-50 hover:shadow-lg cursor-pointer text-black">
            <h1 className="text-3xl">{user.name}</h1>
            <p>{user.bio}</p>
            <button
             className="rounded-lg font-medium bg-transparent border border-blue-500 text-blue-500 px-5 py-1 cursor-pointer hover:scale-105 transition duration-300 ease-in-out"
             onClick={handleClick}
             >
                Click me!
            </button>
        </div>
    )
}

export default Card
import { useState } from "react";

const Login = () => {
    // react hooks
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const loginCredintials = {
        email,
        password
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(loginCredintials)
    }

    const handleClear = (e) => {
        e.preventDefault()
        setEmail("")
        setPassword("")
    }
    
    return (
        <div className = "flex justify-center items-center h-screen" >
            <div className="shadow p-4 m-4 rounded-xl bg-black/90 text-white">
            <h1 className="text-3xl text-center">Login</h1>
            <form className="w-md">
                <div className="flex flex-col mt-8 gap-2">
                    <label htmlFor="email">Email</label>
                    <input 
                    placeholder="example@gmail.com" 
                    type="email" 
                    name="email" 
                    id="email" 
                    className="shadow rounded bg-white/20 p-2"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className="flex flex-col my-4 gap-2">
                    <label htmlFor="password">Password</label>
                    <input 
                    placeholder="********" 
                    type="password" 
                    name="password" 
                    id="password" 
                    className="shadow rounded bg-white/20 p-2"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <div className="flex justify-end">
                    <button onClick={(e) => {handleClear(e)}} className="mt-4 rounded-lg font-medium bg-black/90 border border-white text-white px-5 py-1 cursor-pointer hover:scale-105 transition duration-300 ease-in-out mr-2">Clear</button>
                    <button onClick={(e) => {handleSubmit(e)}} className="mt-4 rounded-lg font-medium bg-black/90 border border-white text-white px-5 py-1 cursor-pointer hover:scale-105 transition duration-300 ease-in-out">Login</button>
                </div>
                <div className="flex justify-center mt-4">
                    <p>Don't have an account?<span className="text-blue-500 cursor-pointer">Sign up</span></p>
                </div>
            </form>
        </div>
        </div>
        
    )
}

export default Login;
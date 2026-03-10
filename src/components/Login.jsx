import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        username: "",
        password: ""
    });

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const username = loginData.username;
        const password = loginData.password;

        fetch("https://dummyjson.com/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        })
        .then(res => res.json())
        .then(data => {
            if(data.accessToken){
                navigate("/dashboard");
            }else{
                navigate("/error");
            }
        })
        .catch(()=>{
            navigate("/error");
        });
    }

    return (
        <div className="login-page">

            <div className="floating-circle c1"></div>
            <div className="floating-circle c2"></div>
            <div className="floating-circle c3"></div>

            <form className="glass-card" onSubmit={handleSubmit}>

                <h2 className="title">Welcome Back</h2>

                <input
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                    className="glass-input"
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={handleChange}
                    className="glass-input"
                />

                <button className="login-btn">Login</button>

            </form>

        </div>
    )
}

export default Login;
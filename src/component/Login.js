import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userApiService } from "../services/userApi";

export default function Login({user, dispatch}){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/dashboard', { replace: true });
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        formValidation();
        if(username !== "" && password !== ""){
            console.log("Login successful");
       
            try{
                const res = await userApiService.validateUser(username, password);
                dispatch({
                    type: "VALIDATE_USER",
                    payload: res.data
                });
                console.log(res); 
            }catch(error){
                console.log(error);
            } 
        }

        resetForm();
    }

    const formValidation = () => {
        if(username === undefined && username === ""){
            setError("Please enter username.");
        }else if(password === undefined && password === ""){
            setError("Please enter password.");
        }
    }

    const resetForm = () => {
        setUsername("");
        setPassword("");
    }

    return(
        <div className="container mt-5">
            <p className="text-danger">{error}</p>
            <form>
                <div className="row text-start">
                    <label className="form-label" htmlFor="username">Enter Username:</label>
                    <input id="username" type="text" value={username} className="form-control form-control-sm" onChange={(e) => setUsername(e.target.value)}></input>
                </div>

                <br></br>
                <div className="row text-start">
                    <label className="form-label" htmlFor="password">Enter Password:</label>
                    <input id="password" type="password" value={password} className="form-control form-control-sm" onChange={(e) => setPassword(e.target.value)}></input>
                </div>

                <br></br>
                <button type="submit" className="btn btn-dark" onClick={(e) => handleSubmit(e)}>Login</button>

                <div className="text-decoration-underline fs-6">
                    <Link to="/register">Register</Link> | 
                    <Link to="/forgot-password"> Forgot Password?</Link>
                </div>

            </form>
        </div>
    );
}
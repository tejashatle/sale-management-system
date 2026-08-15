import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userApiService } from "../services/userApi";

export default function RegisterUser({ user, dispatch }){

    const [userName, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [cPassword, setCPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");

    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
            if (user) {
                navigate('/login', { replace: true });
            }
        }, [user, navigate]);

   

    const handleRegister = async (e) => {
        e.preventDefault();
        const res = formValidation();
        if(res != ""){
            setError(res);
            return;
        }
        const user = {
            userName,
            password,
            fullName,
            email
        }

        try {
            const response = await userApiService.createUser(user);
                dispatch({
                    type: "ADD_USER",
                    payload: response.data
                });
        } catch (error) {
                console.error('Failed to create user:', error);
        }

        clearForm();
        
    }

     const formValidation = () => {
        if(userName === ""){
            return "Username field can not be blank";
        }else if(password === ""){
             return "Password field can not be blank.";
        }else if(cPassword === ""){
            return "Confirm password field can not be blank.";
        }else if(password !== cPassword){
            return "Password and Confirm password should be same.";
        }else if(fullName === ""){
            return "Full name can not be blank.";
        }else if(email === ""){
            return "Email field can not be blank.";
        }else{
            return "";
        }
    }

    const clearForm = (e) => {
        setUsername("");
        setPassword("");
        setCPassword("");
        setFullName("");
        setEmail("");
    }

    return (

        <div className="container mt-4" style={{maxWidth: '400px'}}>
            <p className="text-danger">{error}</p>
        <form className="row g-3">
            <div className="col-12">
                <label for="inputUsername" className="form-label">Username</label>
                <input type="text" className="form-control form-control-sm" id="inputUsername" value={userName} onChange={(e) => setUsername(e.target.value)}/>
            </div>
            <div className="col-12">
                <label for="inputPassword4" className="form-label">Password</label>
                <input type="password" className="form-control  form-control-sm" id="inputPassword4" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div className="col-12">
                <label for="inputCPassword" className="form-label">Confirm Password</label>
                <input type="password" className="form-control  form-control-sm" id="inputCPassword" value={cPassword} onChange={(e) => setCPassword(e.target.value)}/>
            </div>
            
            <div className="col-12">
                <label for="inputFullname" className="form-label">Full Name</label>
                <input type="text" className="form-control form-control-sm" id="inputFullname" value={fullName} onChange={(e) => setFullName(e.target.value)}/>
            </div>

            <div className="col-12">
                <label for="inputEmail" className="form-label">Email</label>
                <input type="text" className="form-control  form-control-sm" id="inputEmail" value={email} onChange={(e) => setEmail(e.target.value)}/>
            </div>
            
            
            <div className="col-14">
                <button type="submit" className="btn btn-outline-dark" onClick={(e) => handleRegister(e)}>Register</button>
        </div>

            <div>
                Already have an account? <Link to="/login">Sign In</Link> 
            </div>
            </form>

            
        </div>
    )

}
import React from "react";

export default function ForgotPassword(){
    return (

        <div className="container" style={{maxWidth: '400px', marginTop: '100px'}} >
            <form>
                <div className="row text-start mb-2">
                    <label className="form-label">Enter email associated with us:</label>
                    <input type="text"  className="form-control form-control-sm" ></input>  
                </div>

                <div className="reset-password">
                    <div className="row text-start mb-2">
                        <label for="inputPassword4" className="form-label">Password</label>
                        <input type="password" className="form-control  form-control-sm" id="inputPassword4" />
                    </div>
                    

                    <div className="row text-start mb-2">
                        <label for="inputCPassword" className="form-label">Confirm Password</label>
                        <input type="password" className="form-control  form-control-sm" id="inputCPassword" />
                    </div>
                </div>

                <br>
                </br>

                <div className="col-14">
                    <button type="submit" className="btn btn-dark">Send Verification Link</button>
                </div>
            </form>
        </div>

    )
}

import React, { useState, useEffect } from "react";
import Layout from "./Layout";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Imng from "./Media/Log.jpg"

function Login()
{
    const navigate = useNavigate();
const handeSubmit=async(e)=>{
e.preventDefault();
const form = e.target;
    const formData = new FormData(form);
debugger
    // Map form fields to API/database columns
    const payload = {
        UserID: formData.get("UserId"),
        Paaswd: formData.get("password")
    }
try{
const response=await fetch(
    "http://localhost:44304/api/UserPanel/Login",
    {
        method:"Post",
        headers :{
             "Content-Type": "application/json",
        },
        body:JSON.stringify(payload),
    }
)
if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
debugger
        const data = await response.json();
        if(data.Status=="Success")
        {
        localStorage.setItem("StudentId",data.Message[0].StdId);
        localStorage.setItem("Userkey",data.Message[0].UserKey);
        localStorage.setItem("UserName",data.Message[0].St_Name);
        localStorage.setItem("BoardName",data.Message[0].BoardName);
        localStorage.setItem("ProfileImage",data.Message[0].ProfileImage);
            if (data.Message[0].UserKey == "1") {

                navigate("/StudendRegistration");
            } else {
                navigate("../user/Profile");

            }

       
        }
        else
        {
            alert(data.Message);
        }
}
catch (err){
  alert("API call failed: " + err.message);
}

}
    return(
<div  > 
     

     <div style={{
        backgroundImage: `url(${Imng})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        height: "100vh",
       filter:"blur(2px)"
      }} ></div>
    <style>
        {
            `
           
            .Loginform
            {
               position: absolute;
                border: 2px solid white;
                width: 498px;
                height: 360px;
                top: 25%;  
                left: 33%;
                background: #0000006b;
   filter: none;
            }
        .Contentdiv{
        width:80%;
        margin-left:7%;
        }
    .inputlogin{
        height: 35px;
    width: 100%;
    outline: none;
    border-radius: 10px;
       background: transparent;
    color: white;
    border: 1px solid #6da7a7;
    margin: 5px;
    padding: 0px;
    }
.btnSubmin
{
    border: none;
    outline: none;
    height: 37px;
    box-shadow: 3px 3px 10px 0px;
    background: #acfbabcf;
    color: black;
    border-radius: 5px;
    margin-left: 68%;
    margin-top: 15px;
    cursor: pointer;
    width: 100px;
    font-size: 17px;
}
    label{
    color:white
    }
form h2{
text-align:center;color:white;
}
            `
        }
    </style>
    <div className="Loginform">
        <form onSubmit={handeSubmit}>

            <h2>Login Here ..</h2>
            <div className="Contentdiv">
                <label>User Id</label>
                <input type="text" name="UserId" className="inputlogin" />
            </div>
             <div className="Contentdiv">
                <label>Password</label>
                <input type="password" name="password" className="inputlogin" />
                
            </div>
            
             <button type="submit" className="btnSubmin">Submit</button>
            
        </form>
    </div>

</div>


    );
}
export default Login;
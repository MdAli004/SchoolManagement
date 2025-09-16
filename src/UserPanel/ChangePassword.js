import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../UserLayout";
import { useParams,useNavigate } from "react-router-dom";

function UserChangePassword()
{
const { id } = useParams();
 const navigate = useNavigate();
    const ChangePassword = async (e) => {
        debugger
        e.preventDefault();
        const form = e.target;
        const fordata = new FormData(form);
var URL=`http://localhost:44304/api/UserPanel/ChangePassword?OldPass=${fordata.get("OldPassword")}&NewPass=${fordata.get("Newpassword")}&ConPass=${fordata.get("Conpassword")}&id=${localStorage.getItem("Userkey")}`
        if (fordata.get("OldPassword") == "" || fordata.get("Newpassword") == "" || fordata.get("Conpassword") == "") {
            alert("Al+l field Required");
            return
        }
        if(fordata.get("Newpassword") !=  fordata.get("Conpassword") )
        {
           alert("Password not Mathed");
            return  
        }
        
        try {

          const response = await fetch(
  URL,
  {
    method: "POST"
  }
);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            if(data.Message=="Password has been updated")
            {
                localStorage.clear();
    navigate("/login");
            }
            alert(data.Message);


            form.reset();

        }
        catch {

        }

    }


    return (
        <Layout>
<div >
<h1>Update Password</h1>
<form onSubmit={ChangePassword}>

<div className="DetailSection">
                    <label>Old Password :</label>
                    <input type="password" name="OldPassword" className="input" />
                </div>
<div className="DetailSection">
                    <label>New Password  :</label>
                    <input type="password" name="Newpassword" className="input" />
                </div>
                <div className="DetailSection">
                    <label>Confirm Password  :</label>
                    <input type="password" name="Conpassword" className="input" />
                </div>
                  <button type="submit" className="btnSubmin">Submit</button>

</form>
</div>
</Layout>
    );

}
export default UserChangePassword;
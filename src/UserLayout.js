import React, { useEffect,useState  } from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "./auth";

const UserLayout = ({ children }) => {
  const [userName, setUserName] = useState("");
  const [profileImage, setProfileImage] = useState("");
     const navigate = useNavigate();
const [showMenu, setShowMenu] = useState(false);

  const handePrifleMenu = () => {
    setShowMenu(!showMenu);
  };
 useEffect(() => {
   
    // Get user details from localStorage
    const name = localStorage.getItem("UserName");
    const image = localStorage.getItem("ProfileImage");

    if (name) setUserName(name);
    if (image) setProfileImage(image);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };



      useEffect(() => {
    // Check login when master page loads
    if (!isLoggedIn()) {
      navigate("/login");
    }
  }, [navigate]);
  return (
    <div>
        <style>
        {`
       .fl-end
       {
           float: inline-end;
       }
        .HeadName{
        height:60px;
        width:100%;
        background:#ca5d5d7a;
        box-shadow:3px 5px 11px black;
        margin-top:-20px;

        }
        .DetailSection25
{
width:22%;
display:inline-block;
margin:10px;
}
        .HeadName h2{
    text-align: center;
    padding: 10px;
    color: black;
    
        }
    nav
    {
        margin-top: -55px;
    position: absolute;
    
    margin-left: 10px;
    
    
    }
    nav button{
    border: none;
    outline: none;
    height: 30px;
    box-shadow: 3px 3px 10px 0px;
    background: #ca5d5d7a;
    color: white;
    border-radius: 5px;
        margin: 3px;
    margin-top: -5px;
        cursor: pointer;
    }

.LoginBtn
{
border: none;
    outline: none;
    height: 30px;
    box-shadow: 3px 3px 10px 0px;
    background: #0000007a;
    color: white;
    border-radius: 5px;
        margin: 3px;
    margin-top: -5px;
        cursor: pointer;
}

          table thead tr {
    height: 32px;
    background: #6da7a7;
}
    .Namesection{
        margin-left: 8%;
    width: 30%;    
    float: left;
    }
    .imgsection{
            float: left;
    width: 60%;
    }
    .profileImagee
    {
    height:160px;
    width:160px;border-radius:50%;
    }
table{
border-collapse:collapse;margin:10px;width:80%;margin-left:8%}
.Resultant
{
float:right;
width:20%;
}


    .Namesection{
        margin-left: 8%;
    width: 30%;    
    float: left;
    }
    .imgsection{
            float: left;
    width: 60%;
    }
    .profileImagee
    {
    height:160px;
    width:160px;border-radius:50%;
    }
table{
border-collapse:collapse;margin:10px;width:80%;margin-left:8%}
.Resultant
{
float:right;
width:20%;
}
.NameSec{
width:30%;
display:block;
margin:10px;

}
.DetailSection
{
width:30%;
display:inline-block;
margin:10px;
}
         .input{
               height: 35px;
    width: 100%;
    outline: none;
    border-radius: 10px;
    margin: 5px;
    border: 1px solid #6da7a7;
        }
    .btnSubmin{
           height: 35px;
    width: 100px;
    background: #6da7a7;
    outline: none;
    border: none;
    box-shadow: 4px 3px 7px -1px;
    margin: 5px;
         }
    .btnMarks{
           height: 35px;
    
    background: #92853bff;
    outline: none;
    border: none;
    box-shadow: 4px 3px 7px -1px;
   margin: 5px;
         }
    .BtnDelete    
    {
      height: 36px;
    background: #e2655cff;
    outline: none;
    width: 100px;
    border: none;
    box-shadow: 4px 3px 7px -1px;
    margin: 5px;
    }

    .BtnEdit    
    {
    height: 25px;    
    background: #ece46cff;
    outline: none;
    border: none;
    width:60px;
    box-shadow: 4px 3px 7px -1px; 
    margin:2px;
    }
.BtnSuccess   
    {
    height: 25px;    
    background: teal;
    outline: none;
    border: none;
    color:white;
    box-shadow: 0px 4px 9px 0px black;
    margin:2px;
    }
    table thead tr {
    height: 32px;
    background: #e6b1b1;
}
    table tbody td
    {
    padding:5px
    }
        
    .profileImagee
    {
    height:60px;
    width:60px;border-radius:50%;
    }
.SecRecord{
    margin-top: 4%;
    padding: 1%;   
    box-shadow: 1px 1px 8px 0px teal;
}
    .Namesection{
        margin-left: 8%;
    width: 30%;    
    float: left;
    }
    .imgsection{
            float: left;
    width: 60%;
    }
    .profileImageeReport
    {
    height:160px;
    width:160px;border-radius:50%;
    }
   .profileIcon {
    float: right;
    margin-top: -55px;
}
.profileIcon img{
    height: 40px;
    width: 40px;
    border-radius: 50%;
  
}
.profileIcon ul{
        background: white;
    padding: 6px;
    margin-left: -9%;
    width: 150px;
    margin-top: 2px;
    
    position: absolute;
}
.profileIcon  ul li{
    padding: 3px;
    list-style: none;
    margin: 1px;
    border-bottom: 1px dashed;
}
    .profileIcon  ul li button
    {
    border: none;
     outline: none;
   background:white;
    cursor: pointer;
    }
    .Menubar ul
    {
        display: inline-flex;
    list-style: none;
    gap: 9px;
    }
.Menubar ul li button
{
border: none;
    outline: none;
    height: 30px;
    box-shadow: 3px 3px 10px 0px;
    background: #ca5d5d7a;
    color: black;
    border-radius: 5px;
    margin: 3px;
    margin-top: -5px;
    cursor: pointer;
}
    footer
    {
        background: rgb(51, 51, 51);
    color: white;
    padding: 10px;
    margin-top: 20px;
    position: fixed;
    bottom: 0;
    width: 100%;
    text-align: center;
    }
    .DetailTextare{
    width:80%;
    margin-left:10%;
    }
.Textarea{
width:80%;
height :45px;
}
.logoutli
{
background:#db1313;
border-bottom:none;
}
.logoutlibutton{
color:white;
background:none !important;
}
#profileEditbtn{
    float: inline-end;
    margin: 5px;
}
    .MainBody
    {
    
    padding:20px;
    margin-bottom:70px
    }
    .float-end{
    float:inline-end;
    }
        `}
        </style>
      {/* Header */}
      <header className="HeadName">
        <h2>User Panel</h2>
        
        <div className="profileIcon">
 {userName ? (
            <div className="flex items-center space-x-3">
              <img src={`http://localhost:44304/${profileImage}`} onClick={()=> handePrifleMenu()} />
              {/* <ul id="profileUL">
                <li> <span>{userName}</span></li>
                <li> <button onClick={handleLogout}>  Logout </button></li>
              </ul> */}
              
              
            
 {showMenu && (
                <ul
                  id="profileUL"
                  className="absolute right-0 mt-12 w-40 bg-white border rounded-lg shadow-lg"
                >
                  <li className="px-4 py-2 border-b">
                    <span>{userName}</span>
                  </li>
                  <li >
                    <button className="" onClick={() => navigate("/user/Update-Password")} >Change Password</button>
                  </li>
                  <li >
                    <button className="" onClick={() => navigate("/user/Profile")} >Profile</button>
                  </li>
                  <li className="logoutli">
                    <button className="logoutlibutton" onClick={handleLogout}>Logout</button>
                  </li>
                </ul>
          )}
</div>
          ) : (
            <button onClick={() => navigate("/Login")} className="LoginBtn">
              Login
            </button>
          )}

           
        </div>
      </header>

<div className="Menubar">
    <ul>
        <li><button onClick={()=>navigate("/User/User-Dashboard")}>Dashboard</button></li>
        <li><button onClick={()=>navigate("/User/studycomponents")}>Study Material</button></li>
        <li><button onClick={()=>navigate("../getStudentReport/"+localStorage.getItem("StudentId")+"")} >Result</button></li>
        <li><button >Lecture</button></li>
        <li><button onClick={()=>navigate("/User/MCQ-Paper")} >MCQ</button></li>
        <li><button onClick={()=>navigate("/User/Fee-Details")} >Fee Detail</button></li>
  
    </ul>
</div>

      {/* Body */}
      <main  className="MainBody">
        {children} {/* Dynamic Page Content */}
      </main>

      {/* Footer */}
      <footer >
        <p>© 2025 My Application</p>
      </footer>
    </div>
  );
};

export default UserLayout;
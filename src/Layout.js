import React, { useEffect,useState  } from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn, logout } from "./auth";

const Layout = ({ children }) => {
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
    if (!isLoggedIn()||localStorage.getItem("UserName") !== "Admin") {

      handleLogout();

      navigate("/login");
    }
    
  }, [navigate]);
  return (
    <div>
        <style>
        {`
        main
        {
        padding:20px;
        margin-bottom:50px
        }
        form
        {
            padding: 1%;
    box-shadow: 0px 0px 10px 2px;
        }
        .HeadName{
        height:60px;
        width:100%;
        background:teal;
        box-shadow:3px 5px 11px black;
        margin-top:-20px;

        }
        .HeadName h2{
    text-align: center;
    padding: 10px;
    color: white;
    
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
    background: #0000007a;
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
.DetailSection25
{
width:22%;
display:inline-block;
margin:10px;
}
 .fl-end
       {
           float: inline-end;
       }
.btnSubmin2 {
    height: 35px;
    width: 33px;
    background: #6da7a7;
    outline: none;
    border: none;
    box-shadow: 4px 3px 7px -1px;
    margin: 5px;
    font-size: 22px;
    font-weight: bold;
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
      height: 25px;    
    background: #e2655cff;
    outline: none;
    width:60px;
    border: none;
    box-shadow: 4px 3px 7px -1px;
    margin:2px;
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
    background: #6da7a7;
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
    display:inline-block;;
    }
.Textarea{
width:80%;
height :45px;
 outline: none;
    border-radius: 10px;
   
    border: 1px solid #6da7a7;
}table tbody td
    {
    padding:5px
    }
    .AnchorSubmit
    {
    height: 25px;
   
    background: #6da7a7;
    outline: none;
    border: none;
    box-shadow: 4px 3px 13px -1px black;
    /* margin: 3px; */
    padding: 2px 12px;
    text-decoration: none;
    color: white;
}
   
        
        `}
        </style>
      {/* Header */}
      <header className="HeadName">
        <h2>Admin Panel</h2>
        <nav>
         <button onClick={() => navigate('/StudendRegistration')}>Go to Registration</button>
         <button onClick={() => navigate("/StudentMarks")}>Add Marks</button>
        <button onClick={()=>navigate("/Admin/studycomponents")}>Study Material</button>
        <button onClick={()=>navigate("/Admin/MCQ")}>MCQ</button>
        <button onClick={()=>navigate("/Admin/Student-Attendance-Details")}>Attendance </button>
        <button onClick={()=>navigate("/Admin/Add-Daily-Task")}>Daily Task </button>
        

         {/* <button onClick={() => navigate("/Login")}>Login</button> */}
        </nav>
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
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                <button onClick={handleLogout}>Logout</button>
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

      {/* Body */}
      <main >
        {children} {/* Dynamic Page Content */}
      </main>

      {/* Footer */}
      <footer >
        <p>© 2025 My Application</p>
      </footer>
    </div>
  );
};

export default Layout;
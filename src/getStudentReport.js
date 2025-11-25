import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "./Layout";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import StudendRegistration  from "./StudendRegistration";
import StudentMarksAct from "./StudentMarks";
function GetReportData()
{
    const [student, setStudent] = useState(null);
    const [StudData,setStudentData]=useState([]);
    const navigate = useNavigate();
const { id } = useParams();
const hadleDataofStudent=async()=>{
    try{
        const response = await fetch(
             "http://localhost:44304/api/Report/GetSingleStudentData/"+id+"",
            {method:"Get"},
        )
       
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
         setStudent(data.Table[0]);
         setStudentData(data.Table1);
         const totalMarks = data.Table1.reduce((sum, student) => sum + (student.Marks || 0), 0);
         document.getElementById("Totalmarks").innerText=totalMarks+"/500";
         var statuss="";
         if(totalMarks>180)
         {
            statuss="<span style='color:Green'>Pass</span>";
         }
         else
         {
           statuss= "<span style='color:Red'>Fail</span>";

         }
         document.getElementById("StatusRs").innerHTML=statuss;
    }
     catch (error) {
        
        alert("Failed to get student.");
}
}
useEffect(()=>{
    hadleDataofStudent();
},[id]
)
    return(
     
<div>
  <style>
        {`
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
    box-shadow: 4px 3px 7px -1px; 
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
}
        `}
        </style>




 <h1>Report for Student </h1>
 <div>
    <div className="Namesection">
<h4>Student Name :{student?.St_Name}</h4>
<h4>Father  Name :{student?.FatherName}</h4>
<h4>School  Name :{student?.SchoolName}</h4>
<h4>Board  Name :{student?.BoardName}</h4>
</div>
<div className="imgsection">
    <img  src={`http://localhost:44304${student?.ProfileImage}`} className="profileImageeReport" />
</div>
 <table border="1" >
        <thead>
          <tr>
           
          
              <th>Subject Name</th>
            <th>Total Obtain Mark</th>
            <th>Passing Marks</th>
          </tr>
        </thead>
        <tbody>
          {StudData && StudData.length > 0 ? (
            StudData.map((m, index) => (
              <tr key={index}>
                <td><strong>{m.Subject}</strong></td>
                <td><strong>{m.Marks}</strong></td>
                <td><strong>{m.minMark}</strong></td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" align="center" >No marks found</td>
            </tr>
          )}
        </tbody>
      </table>
      <div className="Resultant">
        <strong>Total : </strong><span id="Totalmarks"></span>< br />
        <strong id="StatusRs"></strong>
      </div>
 </div>
</div>

    )
    
}


export default GetReportData
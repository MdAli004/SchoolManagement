import React, { useState, useEffect } from "react";
import Layout from "../UserLayout";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Select from "react-select";
import { useParams,useNavigate } from "react-router-dom";
import { use } from "react";

function MCQResult()
{

const { paperKey,studentId } = useParams();
var [Question,setquestion]=useState([]);
var [Paper,setPaper]=useState([]);


const getPaperDetail=async()=>
{
debugger
   try{
var response=await fetch(
    "http://localhost:44304/api/QuestionPanel/GetMCQResultDetail/"+paperKey+"/"+studentId,
    {
        method:"Get",
    }
)
debugger
var data = await response.json();
setquestion(data.Table[0]);
setPaper(data.Table1);
   }
   catch(error)
   {
    alert("Error : "+error.Message);
   }
}


useEffect(()=>{
    getPaperDetail()
},[])

    return(

<Layout>
    <div >
        <style>
            {
                `
                .col-6{
                
                width:50%;
                float:left;
                }
                .col-6 .DetailSection100
                {
                width:100% !important;
                }
                `
            }
        </style>
        <h1>Paper Detail</h1>
    </div>
    <div className="DetailSection25"></div>
    <div className="col-6">
        <div className="DetailSection100">
            <label>Paper Name : {Question?.paperName}</label>
            
        </div>
        <div className="DetailSection100">
            <label>Paper Code : {Question?.PaperCode}</label>
            
        </div>
         <div className="DetailSection100">
            <label>Class : {Question?.className}</label>
            
        </div>
        <div className="DetailSection100">
            <label>Subject : {Question?.Subject}</label>
            
        </div>
         <div className="DetailSection100">
            <label>Total Mark : {Question?.TotalMark}</label>
            
        </div>
         <div className="DetailSection100">
            <label>Obtain Mark : {Question?.Obtainmark}</label>
            
        </div>
        <div className="DetailSection100">
            <label>Status: {Question?.FinalStatus}</label>
            
        </div>
    </div>
    <div className="col-6">
    <img  src={`http://localhost:44304${localStorage.getItem("ProfileImage")}`} className="profileImageeReport" />

    </div>
    <div className="DetailSection25"></div>

    <hr />
    <form >
{Paper.length > 0 ? (
  Paper.map((pp, index) => (
    <div key={pp.PaperKey || index}>
      <input type="hidden" name="Paper" value={pp.paperKey} />
      <h5>{index + 1}. {pp.Question}</h5>
      <div className="DetailSection25">
        A. <input type="radio" value="1" checked={pp.Answer === "A"}  readOnly name={pp.QuestionKey} /> {pp.OptionA}
      </div>
      <div className="DetailSection25">
        B. <input type="radio" value="2" checked={pp.Answer === "B"}  readOnly  name={pp.QuestionKey} /> {pp.OptionB}
      </div>
      <div className="DetailSection25">
        C. <input type="radio" value="3"  checked={pp.Answer === "C"}  readOnly name={pp.QuestionKey} /> {pp.OptionC}
      </div>
      <div className="DetailSection25">
        D. <input type="radio" value="4"  checked={pp.Answer === "D"}  readOnly name={pp.QuestionKey} /> {pp.OptionD}
      </div>
      <h5 style={{color:pp.IsCorrect==="true"?"green":"red"}}>{pp.IsCorrect==="true"?"Correct":"Wrong ,Correct Answer Is :"+ pp.CorrectAns} </h5>
    </div>

  ))
 
) : (
  <p>No questions found</p>

)}

</form>
</Layout>

    )


}
export default MCQResult;
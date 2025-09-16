import React, { useState, useEffect } from "react";
import Layout from "../UserLayout";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Select from "react-select";
import { useParams,useNavigate } from "react-router-dom";
import { use } from "react";

function AllMCQPaperDetail()
{

const { paperKey } = useParams();
var [Question,setquestion]=useState([]);
var [Paper,setPaper]=useState([]);
 const [answers, setAnswers] = useState({});


const handleChange = (PaperKey, QuestionKey, StudentId, Answer) => {
    setAnswers(prev => ({
      ...prev,
      [QuestionKey]: { PaperKey, QuestionKey, StudentId, Answer }
    }));
  };

const getPaperDetail=async()=>
{

   try{
var response=await fetch(
    "http://localhost:44304/api/QuestionPanel/GetMCQPaperDetailForStudent/"+paperKey,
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

  const SubmitMCQAnswer = async (e) => {
    e.preventDefault();
     const form = document.querySelector("form"); // 
  const formData = new FormData(form);
    debugger
    const payload = Object.values(answers);
      const totalQuestions = Paper.length;

  // Check how many answers are given
  const answeredQuestions = Object.keys(answers).length;

  if (answeredQuestions < totalQuestions) {
    alert("⚠️ Please answer all questions before submitting.");
    return;
  }
    if (!window.confirm("Are you sure you ?")) return;

    try {
      var response = await fetch(
        "http://localhost:44304/api/QuestionPanel/SaveAnswerOfMCQ/",
        {
          method: "Post",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        
        })
      debugger
      var data = await response.json();
      alert(data.Message);
      if(data.Message=="Answer Submitted")
      {
        form.reset();
      }
    }
    catch (error) {
      alert("Error : " + error.Message);
    }
  }

useEffect(()=>{
    getPaperDetail()
},[])

    return(

<Layout>
    <div >
        <h1>Paper Detail</h1>
    </div>
    <div >
        <div className="DetailSection">
            <label>Paper Name : {Question?.paperName}</label>
            
        </div>
        <div className="DetailSection">
            <label>Paper Code : {Question?.PaperCode}</label>
            
        </div>
         <div className="DetailSection">
            <label>Class : {Question?.className}</label>
            
        </div>
        <div className="DetailSection">
            <label>Subject : {Question?.Subject}</label>
            
        </div>
         <div className="DetailSection">
            <label>Total Mark : {Question?.TotalMark}</label>
            
        </div>
    </div>
    <hr />
    <form onSubmit={SubmitMCQAnswer}>
{Paper.length > 0 ? (
  Paper.map((pp, index) => (
    <div key={pp.PaperKey || index}>
      <input type="hidden" name="Paper" value={pp.paperKey} />
      <h5>{index + 1}. {pp.Question}</h5>
      <div className="DetailSection25">
        A. <input type="radio" value="1"  onChange={() => handleChange(pp.PaperKey,pp.QuestionKey,localStorage.getItem("StudentId") , "A")} name={pp.QuestionKey} /> {pp.OptionA}
      </div>
      <div className="DetailSection25">
        B. <input type="radio" value="2"  onChange={() => handleChange(pp.PaperKey,pp.QuestionKey,localStorage.getItem("StudentId") , "B")} name={pp.QuestionKey} /> {pp.OptionB}
      </div>
      <div className="DetailSection25">
        C. <input type="radio" value="3"  onChange={() => handleChange(pp.PaperKey,pp.QuestionKey,localStorage.getItem("StudentId") , "C")} name={pp.QuestionKey} /> {pp.OptionC}
      </div>
      <div className="DetailSection25">
        D. <input type="radio" value="4"  onChange={() => handleChange(pp.PaperKey,pp.QuestionKey,localStorage.getItem("StudentId") , "D")} name={pp.QuestionKey} /> {pp.OptionD}
      </div>
    </div>

  ))
 
) : (
  <p>No questions found</p>

)}
<button className="btnSubmin">Submit</button>
</form>
</Layout>

    )


}
export default AllMCQPaperDetail;
    import React, { useState, useEffect } from "react";
import Layout from "../Layout";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Select from "react-select";
function MCQQuestions() {
    const [selected, setSelected] = useState([]);
    const options = [
        { value: "1", label: "Math" },
        { value: "2", label: "Science" },
        { value: "3", label: "English" },
        { value: "4", label: "History" },
        { value: "5", label: "Hindi" },
    ];
      const [showList, setShowList] = useState(false);
  const [paperDetail, setPaperDetail] = useState([]);
const [GetAllpaper,SetpaperDetal]=useState([]);

    const [question, setQuestion] = useState("");
    const [optionA, setOptionA] = useState("");
    const [optionB, setOptionB] = useState("");
    const [optionC, setOptionC] = useState("");
    const [optionD, setOptionD] = useState("");
    const [correct, setCorrect] = useState("");
    const [mcqs, setMcqs] = useState([]);

    const handleAdd = () => {
        if (!question || !optionA || !optionB || !optionC || !optionD || !correct) {
            alert("Please fill all fields!");
            return;
        }
        const newMcq = {
            id: Date.now(),
            question,
            options: { A: optionA, B: optionB, C: optionC, D: optionD },
            correct,
        };

        setMcqs([...mcqs, newMcq]);

        // Clear input fields after adding
        setQuestion("");
        setOptionA("");
        setOptionB("");
        setOptionC("");
        setOptionD("");
        setCorrect("");
    };
const handleDelete = (id) => {
  setMcqs(mcqs.filter((q) => q.id !== id));
};
    const handleSubmit = async (e) => { 
        debugger
        e.preventDefault();
  const form = document.querySelector("form"); // 
  const formData = new FormData(form);

if(formData.get("PaperName")===""||formData.get("className")===""||
formData.get("className")==="0"||formData.get("Subject")===""||formData.get("Subject")==="0"||
formData.get("PassingMark")===""||formData.get("TotalMark")===""||formData.get("formDate")===""||formData.get("toDate")==="")
{
alert("All Field Required (Paper Detail) !!");
return;
}
 if (mcqs.length === 0) {
    alert("Please add atleast one questions.");
    return;
  }
 if (!window.confirm("Are you sure you ?")) return;
 const requestData = {
      Paper: {
        paperName:formData.get("PaperName"),
        Subject: formData.get("Subject"),
        className: formData.get("Class"),
        PassingMark: parseInt(formData.get("PassingMark")),
        TotalMark: parseInt(formData.get("TotalMark")),
        fromdate:formData.get("formDate"),
        todate:formData.get("toDate"),
        CreatedBy:localStorage.getItem("Userkey"),
      },
      Questions: mcqs.map((q) => ({
        Question: q.question,
        OptionA: q.options.A,
        OptionB: q.options.B,
        OptionC: q.options.C,
        OptionD: q.options.D,
        Answer: q.correct
      }))
    };
try {
      const response = await fetch("http://localhost:44304/api/QuestionPanel/SaveMCQ", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestData)
      });

      const result = await response.json();
      alert(result.Message);
      if(result.Message=="Paper Created Successfully")
      {
      form.reset();
       setMcqs([]);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("API Error");
    }

    }

const fetchData = async () => {
  try {
    const response = await fetch("http://localhost:44304/api/QuestionPanel/GetAllMCQ", {
      method: "GET",
    });
    const data = await response.json();
    SetpaperDetal(data);
  } catch (error) {
    alert("Error: " + error.message);
  }
};


const ShowList=async()=>
{ debugger
var forms=document.getElementById("List");
if((!showList))
{
 forms.innerText="Show Form";
 fetchData();
setShowList(showList);


}
else
{
    setShowList(!showList);

forms.innerText="Show List";  
}
  setShowList(!showList);
}
const handleActiveDeative=async(id)=>{

    
    try{

        var response=await fetch("http://localhost:44304/api/QuestionPanel/ActiveDeactive/"+id,
            {
                method:"Post"
            }
        )
  const data = await response.json();
  alert(data.Message);
fetchData();
    }
    catch(error)
    {
         alert("Error : "+error.Message);
    }

}

    return (
        <Layout>
            <div >
                <h1>MCQ Type Questions <button className="btnSubmin fl-end" id="List" onClick={ShowList}>Show List</button> </h1>
            </div>
            <div  id="NewFormSection" style={{ display: showList ? "none" : "block" }}>
                <form onSubmit={handleSubmit}>
                    <h3>Paper Detail</h3>
                    <div className="DetailSection">
                        <label>Paper Name:</label>
                        <input name="PaperName" className="input" type="text" />

                    </div>
                    <div className="DetailSection">
                        <label>class :</label>
                        <select className="input"  name="Class">
                            <option>Select Here..</option>
                            <option  value="9" >9</option>
                            <option  value="10" >10</option>
                            <option  value="11" >11</option>
                            <option  value="12" >12</option>
                        </select>
                    </div>
                    <div className="DetailSection">
                        <label>Subject:</label>
                        <Select name="Subject" className="input" options={options} value={selected} onChange={setSelected} placeholder="Choose subjects..." />

                    </div>
                    <div className="DetailSection25">
                        <label>Total Marks:</label>
                        <input className="input" name="TotalMark" type="text" />

                    </div>
                    <div className="DetailSection25">
                        <label>Passing Mark:</label>
                        <input className="input" name="PassingMark" type="text" />

                    </div>
                    <div className="DetailSection25">
                     <label>From Date:</label>
                        <input className="input" name="formDate" type="date" />
                    </div>
                    <div className="DetailSection25">
                     <label>To Date:</label>
                        <input className="input" name="toDate" type="date" />
                    </div>
                    <h3>Question Detail</h3>
                    <div className="DetailTextare">
                        <label>Question :</label>
                        <br />
                        <textarea className="Textarea"  value={question} name="Remark" onChange={(e) => setQuestion(e.target.value)}></textarea>
                    </div>
                    <div className="DetailSection25">
                        <label>Opotion A:</label>
                        <input className="input" value={optionA} type="text" onChange={(e) => setOptionA(e.target.value)} />

                    </div>
                    <div className="DetailSection25">
                        <label>Opotion B:</label>
                        <input className="input" value={optionB} type="text" onChange={(e) => setOptionB(e.target.value)} />

                    </div>
                    <div className="DetailSection25">
                        <label>Opotion C:</label>
                        <input className="input" value={optionC} type="text" onChange={(e) => setOptionC(e.target.value)} />

                    </div>
                    <div className="DetailSection25">
                        <label>Opotion D:</label>
                        <input className="input" value={optionD} type="text" onChange={(e) => setOptionD(e.target.value)} />

                    </div>
                    <div className="DetailSection25">
                        <label>Answer :</label>
                        <select value={correct} className="input" onChange={(e) => setCorrect(e.target.value)}>
                            <option value="">--Select--</option>
                            <option value="A">Option A</option>
                            <option value="B">Option B</option>
                            <option value="C">Option C</option>
                            <option value="D">Option D</option>
                        </select>
                    </div>
                    <button type="button" onClick={handleAdd} className="btnSubmin2">+</button>
                    <button className="btnSubmin" onClick={handleSubmit}>Final Submit</button>
                    <h3>All Question</h3>
                    <table border="1">
                        <thead>
                            <tr>
                                <th>Sr.</th>
                                <th>Question</th>
                                <th>Option A</th>
                                <th>Option B</th>
                                <th>Option C</th>
                                <th>Option D</th>
                                <th>Answer</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mcqs.map((q,index) => (
                                <tr key={q.id}>
                                  <td>{index + 1}</td> 
                                    <td>{q.question}</td>
                                    <td>  {q.options.A}</td>
                                       <td>  {q.options.B} </td>
                                       <td>  {q.options.C} </td>
                                       <td>  {q.options.D}
                                    </td>
                                    <td>{q.correct}</td>
                                    <td> <button onClick={() => handleDelete(q.id)}>❌</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                </form>
            </div>
            <div className="DataSection"  style={{ display: showList ? "block" : "none" }}>
                <table border="1">
                    <thead>
                        <tr>
                            <th>Sr</th>
                            <th>Paper Name</th>
                            <th>Paper Code</th>
                            <th>Class</th>
                            <th>Subject</th>
                            <th>Total Mark</th>
                            <th>Passing Mark</th>
                           
                            <th>Action</th>

                        </tr>
                    </thead>
                    <tbody>
                        {GetAllpaper.map((pp,index) => (
                            <tr key={pp.PaperKey}>
                                <td>{index + 1}</td>
                                <td>{pp.paperName}</td>
                                <td>{pp.PaperCode}</td>
                                <td>{pp.className}</td>
                                <td>{pp.Subject}</td>
                                <td>{pp.TotalMark}</td>
                                <td>{pp.PassingMark}</td>

                                <td><button onClick={() => handleActiveDeative(pp.PaperKey)}  className={pp.IsActive==1?"BtnDelete":"BtnSuccess" }>{pp.IsActive==1?"Inactive":"Active" }</button></td>
                            </tr>

                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    )

}

export default MCQQuestions;
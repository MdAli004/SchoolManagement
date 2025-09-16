import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../UserLayout";
import { useParams,useNavigate } from "react-router-dom";
import Select from "react-select";
function AllMCQPaper()
{
    const navigate = useNavigate();
const [GetAllpaper,SetpaperDetal]=useState([]);

const handleGetallPaperData=async()=>{
try{

var response=await fetch(
    "http://localhost:44304/api/QuestionPanel/GetMCQPaperForStudent/"+localStorage.getItem("StudentId")+"",
    {
        method:"Get",
    }
)
debugger
const data = await response.json();
           
             SetpaperDetal(data);
}
catch(error)
{
    alert("Error : "+error.Message);
}

}

const GetPaperDetail=()=>{
    
}

useEffect(()=>{
    handleGetallPaperData();
},[]);

    return (
        <Layout>
            <div >
                <h1>All MCQ Question</h1>
            </div>
              <div className="DataSection"  >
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
                            <th>Status</th>
                           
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
                                <td>{pp.subjectName}</td>
                                <td>{pp.TotalMark}</td>
                                <td>{pp.PassingMark}</td>
                                <td>{pp.result}</td>

                                <td>{pp.result!=="Attempt"?(<button onClick={() => navigate('/User/MCQ-Paper-Detail/'+pp.PaperKey)}  className='BtnDelete'>Attempt</button>):(<button onClick={() => navigate('/User/MCQ-Result-Detail/'+pp.PaperKey+'/'+localStorage.getItem("StudentId"))}  className='btnSubmin'>View</button>)}</td>
                            </tr>

                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    )


}
export default AllMCQPaper;

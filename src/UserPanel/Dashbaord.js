import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../UserLayout";
import { useParams,useNavigate, Navigate } from "react-router-dom";
import imagess from "../Media/attendance.png"
import { Bar } from "react-chartjs-2";
import swal from "sweetalert";

import { Chart as ChartJS, CategoryScale, LinearScale, BarElement,Title ,Tooltip,Legend} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function UserDashbaord()
{
  const [fileName, setFileName] = useState("");
  const [fileBase64, setFileBase64] = useState("");
  const [show, setShow] = useState(false);
  const [modalData, setModalData] = useState({ tasktext: "", taskKey: null });
  const [GetdailyTask, SetdailyTask] = useState([]);
  const showAlert = (msg) => {
        swal("Success !", msg, "success");
    };

    const showError = (err) => {
        swal("Oops !", err, "error");

    }

      const [cdata, setCdata] = useState({
    labels: [],
    datasets: [],
  });
    const data = [
  { name: "Jan", uv: 400, pv: 240 },
  { name: "Feb", uv: 300, pv: 139 },
  { name: "Mar", uv: 200, pv: 980 },
  { name: "Apr", uv: 278, pv: 390 },
  { name: "May", uv: 189, pv: 480 },
];
    const navigate=useNavigate();



  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "" },
    },
  };
 const handleStudentAttendanceData = async () => {
        
      debugger
        var AcaedmicYear = document.querySelector("select[name='AcademicYear']").value;
       
        
        var Urls = "";
       
      
            Urls = "http://localhost:44304/api/Attendance/GetStudentYearlyData/" + localStorage.getItem("StudentId") + "/" + AcaedmicYear + "/" + 0;
        
        try {
            const response = await fetch(Urls,
                {
                    method: "Get",
                }
            );
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
debugger
            const ddata = await response.json();
           if (!ddata.Table || ddata.Table.length === 0) {
      // 🛑 No data for this year
      setCdata({
        labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
        datasets: [
          {
            label: "Votes",
            data: Array(12).fill(0), // show 0
            backgroundColor: [
              "#b2edc2","#d6edb2","#b2dded","#d3b2ed",
              "#edb2b2","#96b096","#b2edc2","#d6edb2",
              "#b2dded","#d3b2ed","#edb2b2","#96b096",
            ],
          },
        ],
      });
      return;
    }
  setCdata({
        labels: [
          "Jan","Feb","Mar","Apr","May","Jun",
          "Jul","Aug","Sep","Oct","Nov","Dec",
        ],
        datasets: [
          {
            label: "Record",
            data: [
              ddata.Table[0].January,
              ddata.Table[0].February,
              ddata.Table[0].March,
              ddata.Table[0].April,
              ddata.Table[0].May,
              ddata.Table[0].June,
              ddata.Table[0].July,
              ddata.Table[0].August,
              ddata.Table[0].September,
              ddata.Table[0].October,
              ddata.Table[0].November,
              ddata.Table[0].December,
            ],
            backgroundColor: [
              "#b2edc2","#d6edb2","#b2dded","#d3b2ed",
              "#edb2b2","#96b096","#b2edc2","#d6edb2",
              "#b2dded","#d3b2ed","#edb2b2","#96b096",
            ],
          },
        ],
      });

        }
        catch (error) {
           
        }

    }

const GetDailyTaskData=async()=>{
    try{
const response=await fetch("http://localhost:44304/api/DailyTask/GetallClassdatafodailyTask/"+ localStorage.getItem("StudentId"),
    {
        method:"Get",
        headers:{
          "content-type": "application/json"
        }
    }
)
const dsata=await response.json();
SetdailyTask(dsata.Table)
    }
    catch(error)
    {
        showError(error);
    }
}

const handleModalPopup=(taskKey,TaskName)=>{
debugger
setModalData({tasktext:TaskName,taskKey: taskKey})

if(show==true)
{
  setShow(false)
}
else
{
  setShow(true)
}


}

const handleFileChange = (e) => {
    debugger
    const file = e.target.files[0];

    if (file) {
     
      // Rename file (e.g., use Date.now() + .jpg)
      const newFileName =file.name;
      setFileName(newFileName);

      // Convert to base64
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setFileBase64(reader.result.split(",")[1]); // remove "data:image/png;base64,"
      };
    }
  };

const handleUploadTask=async()=>{

var payload={
    TaskKey:modalData.taskKey,
   uploadDoc: fileName + "|" + fileBase64,
   Remark:document.querySelector("textarea[name='Remark']").value,
   StudentKey:localStorage.getItem("StudentId"),
   CreatedBy:localStorage.getItem("StudentId"), 
}
try{


const response=await fetch("http://localhost:44304/api/DailyTask/SaveDailyTaskByStudent",
  {
    method:"post",
    headers:{
       "content-type": "application/json"
    },
    body:JSON.stringify(payload),
  })

  const data=await response.json();
 if(data.Code=="200")
            {
            showAlert(data.Message);
            setShow(false)
            }
            else
            {
                showError(data.Message)
            }
}
catch(error)
{
  showError(error)
}


}

 useEffect(() => {
      //  hadleDataofStudent();
       handleStudentAttendanceData()
GetDailyTaskData();
    }, []);


    return (

        <Layout>
            <style>
                {`
.cardContent{
    padding: 10px;
    height: 42px;
    width: 91%;
    border: 1px solid #e3c7c7;
    margin: 2%;
 transition: all 0.5s ease; 
  transform: translateY(0);
}
.cardContent:hover{
    background: #ca5d5d7a;
    color: white;
    transform: translateY(-5px);
}
 .CharContainer {
    width: 45%;
    padding: 10px;
    /* margin: 17px; */
    margin-top: 4%;
    box-shadow: 1px 1px 7px;
    height: 410px;
    float: left;
    margin-left: 35px;
    margin-bottom: 11%;
}
    .Card{
        height: 150px;
    width: 24%;
    display: flex;
    background: #ca5d5d7a;
    padding: 1px;
    margin:5px;
    float:left;
    border-radius:10px;
    }
    .card-body
    {

        height: 55px;
    float: left;
   margin:15px;
}.icon-Image
{
height:65px;

}
.Card a{
width:100%;cursor:pointer}.Con strong
{
    font-size: 22px;
    line-height: 3;
}

::-webkit-scrollbar {
  width: 2px;
}

/* Track */
::-webkit-scrollbar-track {
  box-shadow: inset 0 0 5px grey; 
  border-radius: 10px;
}
 
/* Handle */
::-webkit-scrollbar-thumb {
  background: red; 
  border-radius: 1px;
}

/* Handle on hover */
::-webkit-scrollbar-thumb:hover {
  background: #e7a8a8ff; 
}
               .My-Modal {

       border: 1px solid red;
    height: 460px;
    width: 600px;
    position: fixed;
    left: 31%;
    top: 10%;
    box-shadow: 10px 20px 60px 20px;
    background: white;
                }
    .DetailSection12 {
    width: 80%;
    display: inline-block;
    margin: 45px;
}
    `}
            </style>
            <div >
                <h4> Dashboard <span className="float-end">Welcome : {localStorage.getItem("UserName")}</span> </h4>
            </div>
            <div className="DetailSection">
                <label>Academic Year</label>
                <select className="input" name="AcademicYear" onChange={handleStudentAttendanceData} >
                   
                    <option value="2025-26">2025-26</option>
                    <option value="2026-27">2026-27</option>

                </select>
            </div>

            <div>
                <div className="Card">
                    <a onClick={()=>navigate("/User/User-Attendance-Details")}>
                        <div className="icon card-body">
                            <img className="icon-Image" src={imagess} />
                        </div>
                        <div className="Con card-body">
                            <strong>Attendance</strong>
                        </div>
                    </a>

                </div>
                <div className="Card">
                    <a onClick={()=> navigate("/User/studycomponents")}>
                        <div className="icon card-body">
                            <img className="icon-Image" src={imagess} />
                        </div>
                        <div className="Con card-body">
                            <strong>Study Material</strong>
                        </div>
                    </a>
                </div>
                <div className="Card" >
                    <a onClick={()=> navigate("/User/studycomponents")}>
                        <div className="icon card-body">
                            <img className="icon-Image" src={imagess} />
                        </div>
                        <div className="Con card-body">
                            <strong>Lecture</strong>
                        </div>
                    </a>
                </div>
                <div className="Card">
                    <a>
                        <div className="icon card-body">
                            <img className="icon-Image" src={imagess} />
                        </div>
                        <div className="Con card-body">
                            <strong>Results</strong>
                        </div>
                    </a>
                </div>

            </div>

              {/* <div >
                
        <LineChart width={600} height={300} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="uv" stroke="#8884d8" />
      <Line type="monotone" dataKey="pv" stroke="#82ca9d" />
    </LineChart>
                </div>           */}
<div className="CharContainer">
    <div className="HeadName">
    <h2>Yearly Attendance Data</h2>
</div>
    <Bar data={cdata} options={options} />
</div>

<div className="CharContainer">

          <div className="HeadName">
            <h2>Daily Tast</h2>
          </div>
          <div style={{overflow:"auto",height:"318px"}}>
          {GetdailyTask.map((st)=>(
          <div  onClick={() => handleModalPopup(st.TaskKey,st.TaskName)} className="cardContent" key={st.TaskKey}>
            <span><span style={{ color: "red", fontWeight: "bold" }} >⇒</span> {st.TaskName} </span><br />
             <span style={{ float: "right",marginLeft:"10px" }}>{st.CreatedOn}</span><span style={{color:"red",float: "right"}}>{st.IsNew}</span> 
          </div>
))}
        </div>
</div>



{show && (
        <div className="My-Modal" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="HeadName">
                <h2 >Upload your task</h2>
                {/* <button type="button" className="btn-close" onClick={() => setShow(false)}></button> */}
              </div>
              <div className="modal-body">
              <div className="DetailSection12">
                <div >
                  <strong>Task : <label id="taskNames">{modalData.tasktext}</label></strong>
                <br /><br />

                </div>
                <div >
                  <label>Upload File</label>
                  <input type="file" onChange={handleFileChange} className="input" name="UploadFile" />
                </div>
                <div>
                  <label>Remark</label>
                  <textarea className="input" name="Remark"></textarea>
                </div>
                
                <button className="btnSubmin" onClick={handleUploadTask} >Submit</button>
              </div>
              </div>
              <div className="modal-footer">
                <button className="BtnDelete float-end" onClick={() => setShow(false)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

        </Layout>

    );



}
export default UserDashbaord;
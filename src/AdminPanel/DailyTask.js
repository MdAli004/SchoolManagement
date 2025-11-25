import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../Layout";
import { useParams, useNavigate } from "react-router-dom";
import Select from "react-select";
import swal from "sweetalert";
 
function DailyTask()
{
    const navigate = useNavigate();
     const options = [
        { value: "1", label: "Math" },
        { value: "2", label: "Science" },
        { value: "3", label: "English" },
        { value: "4", label: "History" },
        { value: "5", label: "Hindi" },
    ];
      const [selected, setSelected] = useState([]);
      const [GetdailyTask,SetdailyTask]=useState([]);
      const[TaskKey,SettaskKey]=useState("")
 const showAlert = (msg) => {
        swal("Success !", msg, "success");
    };

    const showError = (err) => {
        swal("Oops !", err, "error");

    }
    const handleEdit = (GetdailyTask) => {
debugger
        const ids = GetdailyTask.SubjectKey.split(",").map(Number); // [1,3,2]
        const defaultValues = options.filter(opt => ids.includes(Number(opt.value)));
        setSelected(defaultValues);
        document.querySelector("input[name='Tasktitle']").value = GetdailyTask.TaskName;
        document.querySelector("select[name='Classes']").value = GetdailyTask.ClassName;
        document.querySelector("textarea[name='Remark']").value = GetdailyTask.Description;
       document.getElementsByClassName("btnSubmin")[0].innerText = "Update"
SettaskKey(GetdailyTask.TaskKey);

    }
    const Handlesubmit=async(e)=>
    {
debugger
        const SelectSubject = selected.map(s => s.value).toString();
        e.preventDefault();
        const form = document.querySelector("form");
        const formdata = new FormData(form);

        if(SelectSubject === "" || SelectSubject === null||formdata.get("ClassName") === "" || formdata.get("ClassName") === "0" ||formdata.get("Tasktitle")=="")
        {
            showError("Please select class and subject and Title")
            return;
        }
        var payload = {
            SubjectKey:   SelectSubject,
            ClassName:    formdata.get("Classes"),
            TaskName:     formdata.get("Tasktitle"),
            Description:  formdata.get("Remark"),
            Createdby:localStorage.getItem("StudentId"),
            TaskKey:TaskKey===null?0:TaskKey
        }

        try{
            const response=await fetch("http://localhost:44304/api/DailyTask/SaveDailyTasks",
                {
                    method:"Post",
                    headers:{
                        "content-type": "application/json"
                    },
                    body:JSON.stringify(payload),
                }
            )
            const result=await response.json();
             if(result.Code=="200")
            {
                GetDailyTaskData();
            showAlert(result.Message);form.reset();setSelected([])
            }
            else
            {
                showError(result.Message)
            }

        }
        catch(error)
        {
            showError(error.message);
        }



    }
const GetDailyTaskData=async()=>{
    try{
const response=await fetch("http://localhost:44304/api/DailyTask/GetalldatafodailyTask",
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

    const HandleSubject = (idss) => {
        if (!idss) return "";
        const ids = idss.split(",").map(Number);
        const subjects = options
            .filter(opt => ids.includes(Number(opt.value)))
            .map(opt => opt.label);
        return subjects.join(", ");
    };

    const handleDelete = async(id) => {


        try {
            const response =await fetch("http://localhost:44304/api/DailyTask/DeleteDailyTask/"+id,
                {
                    method: "Delete",
                    headers: {
                        "content-type": "application/json"
                    }
                }
            )
            const result =await response.json();
            if (result.Code == "200") {
                GetDailyTaskData();
                showAlert(result.Message);
            }
            else {
                showError(result.Message)
            }
        }
        catch (error) {
            showError(error);
        }


    }


useEffect(() => {
  GetDailyTaskData();
}, []);

    return (

<Layout>
<div >
    <h3>Add Daily Task</h3>
</div>

<div >

  <form onSubmit={Handlesubmit}>
               <div className="DetailSection">
                    <label>Class :</label>

                        <select  className="input" name="Classes">
                            <option>Select Here..</option>
                            <option>9</option>
                            <option>10</option>
                            <option>11</option>
                            <option>12</option>
                        </select>
                    </div>
                <div className="DetailSection">
                    <label>Subject :</label>
                    <Select className="input" name="Subjects"  options={options}  isMulti  value={selected} onChange={setSelected} placeholder="Choose subjects..."  />
                        
                </div>
                <div className="DetailSection">
                    <label>Task Title:</label>
                    <input type="text" name="Tasktitle" className="input"   />
                    <span id="filename"></span>
                </div>
                <div className="DetailTextare">
                    <label>Remark :</label>
                    <br />
                    <textarea className="Textarea" name="Remark"></textarea>
                </div>
                
                    <button type="submit" id="btnSubmit" className="btnSubmin">Submit</button>
                
            </form>

</div>

<div className="SecRecord">
    <h3>All Record</h3>
    <table border={"1"}>
        <thead>
            <tr>
                <th>Class</th>
                <th>Subject</th>
                <th>Title</th>
                <th>Description</th>
                <th>Created Date</th>
                <th style={{width:"25%"}}>Action</th>
            </tr>
        </thead>
        <tbody>
            {Array.isArray(GetdailyTask) && GetdailyTask.length > 0 ? (
            GetdailyTask?.map((dt)=>(
                <tr key={dt.TaskKey}>
                    <td>{dt.ClassName}</td>
                    <td> {HandleSubject (dt.SubjectKey)}</td>
                    <td>{dt.TaskName}</td>
                    <td>{dt.Description}</td>
                    <td>{dt.CreatedOn}</td>
                    <td>
                        <button className="BtnSuccess" >Active</button>
                        <button className="BtnEdit" onClick={()=>handleEdit(dt)} >Edit</button>
                        <button className="BtnDelete" onClick={()=>handleDelete(dt.TaskKey)} >Delete</button>
                        <button className="AnchorSubmit" onClick={() => navigate('/Admin/Get-All-Submitted-task/'+dt.TaskKey)}   >View</button>
                    </td>
                </tr>
           ))) : (
  <tr>
    <td colSpan="6" style={{ textAlign: "center" }}>
      No tasks found
    </td>
  </tr>
)}
        </tbody>
    </table>
</div>

</Layout>

    )
}
export default DailyTask;
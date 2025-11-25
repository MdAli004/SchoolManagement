import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../Layout";
import { useParams, useNavigate } from "react-router-dom";
import Select from "react-select";
import { getSuggestedQuery } from "@testing-library/dom";
import swal from "sweetalert";

function GetSubmittedDetail(){
const { TaskKey } = useParams();
const [GetTask,Settask]=useState([]);
const showError = (err) => {
        swal("Oops !", err, "error");
    }

    const handleData = async () => {
        try {
            const response = await fetch("http://localhost:44304/api/DailyTask/GetAllSubmittedData/" + TaskKey,
                {
                    method: "Get",
                    headers: {
                        "content-type": "application/json"
                    }
                }
            )
            const dsata = await response.json();
            debugger
              Settask(dsata);
        }
        catch (error) {
            showError(error);
        }
    }
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",   // gives Oct, Nov, Dec
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false     // 24-hour format, remove if you want AM/PM
  }).replace(",", ""); // remove extra comma
};

useEffect(() => {
 handleData();
}, []);
    return (

<Layout>
<div className="SecRecord">
    <h2>All Submitted Task for : {GetTask[0]?.TaskName}</h2>


<table border={"1"}>
    <thead>
        <tr>
            <th>Sr </th>
            <th>Student Name </th>
            <th>Class </th>
            <th>Remark </th>
            <th>Submit Date </th>
            <th>View</th>
        </tr>
    </thead>
        <tbody>
            {GetTask.map((st,index)=>

<tr key={st.SubmittedDate}>
    <td>{(index+1)}</td>
    <td>{st.StudentName}</td>
    <td>{st.ClassName   }</td>
    <td>{st.Remark}</td>
    <td>{formatDate(st.SubmittedDate)}</td>
<td><a href={"http://localhost:44304/"+st.Docs} target="_blank" className="AnchorSubmit">View</a></td>
            </tr>

            )}
            
        </tbody>


</table></div>
</Layout>

    )
}
export default GetSubmittedDetail;
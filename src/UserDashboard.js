import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "./UserLayout";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import StudendRegistration  from "./StudendRegistration";
import StudentMarksAct from "./StudentMarks";
function UserDashboard()
{
    const [student, setStudent] = useState(null);
    const [StudData,setStudentData]=useState([]);
    const navigate = useNavigate();
const { id } = useParams();
return(
<Layout>
<div><h1>Welcome to user panel</h1></div>
</Layout>

)





}
export default UserDashboard;
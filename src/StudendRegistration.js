import React, { useState, useEffect ,useRef} from "react";
import { useNavigate } from "react-router-dom";
import Layout from "./Layout";
import axios from "axios"; 

function StudentRegistration() {

      const navigate = useNavigate();
      const [editingId, setEditingId] = useState(null);
      const [students, setStudents] = useState([]);
      const [fileName, setFileName] = useState("");
      const [fileBase64, setFileBase64] = useState("");
      
      const submitButtonRef = useRef(null);
   const handleFileChange = (e) => {
    debugger
    const file = e.target.files[0];

    if (file) {
     
      // Rename file (e.g., use Date.now() + .jpg)
      const newFileName =Date.now() + ".jpg";
      setFileName(newFileName);

      // Convert to base64
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setFileBase64(reader.result.split(",")[1]); // remove "data:image/png;base64,"
      };
    }
  };

const fetchStudents = async () => {
    try {
      const response = await fetch(
        "http://localhost:44304/api/StudentMaster/GetAllStudentData"
      );
      if (!response.ok) throw new Error("Failed to fetch students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };
  useEffect(() => {
    fetchStudents(); // fetch on page load
  }, []);
const handleEdit = async(students)=>{
   
document.querySelector("input[name='name']").value=students.St_Name;
document.querySelector("input[name='fname']").value=students.FatherName;
document.querySelector("input[name='Schoolname']").value=students.SchoolName;
document.querySelector("input[name='BoardName']").value=students.BoardName;
 document.getElementsByClassName("btnSubmin")[0].innerText = "Update"
 setEditingId(students.StdId);
 window.scrollTo({ top: 0, behavior: "smooth" });
    if (submitButtonRef.current) {
      submitButtonRef.current.focus();
    }
}
const handleDelete=async(id)=>{

    if (!window.confirm("Are you sure you want to delete this student?")) return;
                                                                                        
  try {
    const response = await fetch(
      `http://localhost:44304/api/StudentMaster/DeleteStudent/${id}`,
      { method: "DELETE" }
    );

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    alert("Deleted successfully!");
    fetchStudents(); // Refresh list
  } catch (error) {
    console.error("Error deleting student:", error);
    alert("Failed to delete student.");
  }
}

const handleUsers=async(id)=>{

    if (!window.confirm("Are you sure?")) return;
try{
const response=await fetch(
  `http://localhost:44304/api/StudentMaster/CreateNewUser/${id}`,
  {
    method:"Post"
  }
)
if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

 const data = await response.json();
        console.log("Saved successfully:", data);
        alert(data.Message);

}
catch
{
alert("Failed to delete student.");
}
}

const handleSubmit = async (e) => {
    e.preventDefault();
  
    var baseURL="";

baseURL="http://localhost:44304/api/StudentMaster/SaveStudent"
    // Get form data
    const form = e.target;
    const formData = new FormData(form);

    // Map form fields to API/database columns
    const payload = {
        St_Name: formData.get("name"),
        FatherName: formData.get("fname"),
        SchoolName: formData.get("Schoolname"),
        BoardName: formData.get("BoardName"),
        StdId: editingId == null ? 0 : editingId,
        ProfileImage:fileName+"|"+ fileBase64,
    };

    try {
        const response = await fetch(
            baseURL, // Use your HTTP port
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("Saved successfully:", data);
        alert(data.Message);
fetchStudents();
        form.reset(); // clear the form
    } catch (error) {
        console.error("Error saving form:", error);
        alert("Failed to register student.");
    }
};

  return (
    <Layout>
    <div >
       

    
     

      
      <form  onSubmit={handleSubmit}>
        <h3>Student Registration</h3>
        <div class="DetailSection">
          <label>Student Name:</label>
          <input type="text" name="name" className="input" />
        </div>
        <div class="DetailSection">
          <label>Father Name:</label>
          <input type="text" name="fname" className="input" />
        </div>
        <div class="DetailSection"> 
          <label>School Name:</label>
          <input type="text" name="Schoolname" className="input" />
           </div>

              <div class="DetailSection">
                  <label>Board Name:</label>
                  <input type="text" name="BoardName" className="input" />
              </div>
              <div class="DetailSection">
                  <label>Profile:</label>
                  <input type="file" name="profile" className="input" onChange={handleFileChange}/>
              </div>
        <br></br>
        <button type="submit" ref={submitButtonRef} className="btnSubmin">Register</button>
         <button type="button" className="btnMarks" onClick={() => navigate("/StudentMarks")}>  Go to Student Marks  </button>
      </form>
      <div className="SecRecord">
       <h3>Saved Students:</h3>
      <table border="1" >
        <thead>
          <tr>
           
            <th>Student </th>
            <th>Student Name</th>
            <th>Father Name</th>
            <th>School</th>
            <th>Board</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((stu) => (
            <tr key={stu.StdId}>
             
              <td><img  src={`http://localhost:44304${stu.ProfileImage}`} className="profileImagee" /></td>
              <td>{stu.St_Name}</td>
              <td>{stu.FatherName}</td>
              <td>{stu.SchoolName}</td>
              <td>{stu.BoardName}</td>
              <td className="actionSec"><button onClick={() =>handleEdit(stu)} className="BtnEdit">Edit</button>
              <button onClick={()=>handleDelete(stu.StdId)} className="BtnDelete" >Delete</button>
              <button  className="BtnDelete" onClick={()=> navigate("/getStudentReport/"+stu.StdId+"")} >View</button>
              <button  className="BtnSuccess" onClick={()=> handleUsers(stu.StdId)} >Make User</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
    </Layout>
  );
}

export default StudentRegistration;

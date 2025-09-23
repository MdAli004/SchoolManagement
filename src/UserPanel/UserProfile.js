import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../UserLayout";
import { useParams,useNavigate } from "react-router-dom";
import Select from "react-select";
import swal from "sweetalert";
function UserProfile()
{
    const [fileName, setFileName] = useState("");
    const [fileBase64, setFileBase64] = useState("");
    const [student, setStudent] = useState(null);
    const [StudData, setStudentData] = useState([]);
    var [profiledata,SetProfileData]=useState([]);
    const[Attendace,SetAttendance]=useState([]);
    const navigate = useNavigate();
    const options = [
        { value: "1", label: "Math" },
        { value: "2", label: "Science" },
        { value: "3", label: "English" },
        { value: "4", label: "History" },
        { value: "5", label: "Hindi" },
    ];

  const [selected, setSelected] = useState([]);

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
const showAlert = (msg) => {
    swal("Dear "+localStorage.getItem("UserName")+" !", msg, "success");
  };

  const showError=(err)=>{
    swal("Dear "+localStorage.getItem("UserName")+" !", err, "error");

  }
  
    var hadleDataofStudent = async () => {
        try {
            const response = await fetch(
                "http://localhost:44304/api/Report/GetSingleStudentData/" + localStorage.getItem("StudentId") + "",
                { method: "Get" },
            )

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            setStudent(data.Table[0]);
            setStudentData(data.Table1);
            document.querySelector("input[name='St_Name']").value = data.Table[0].St_Name;
            document.querySelector("input[name='FatherName']").value = data.Table[0].FatherName;
         
            localStorage.setItem("ProfileImage",data.Table[0].ProfileImage);
        }
        catch (error) {

            alert("Failed to get student.");
        }
    }
    var hadleProfileDataofStudent = async () => {
        try {
            const response = await fetch(
                "http://localhost:44304/api/UserPanel/GetProfileData/" + localStorage.getItem("StudentId") + "",
                { method: "Get" },
            )

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            debugger
            const data = await response.json();
            if (data != null) {
                const date = new Date(data.DateOfBirth);

                const mm = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
                const dd = String(date.getDate()).padStart(2, "0");
                const yyyy = date.getFullYear();
                const formatted = `${yyyy}-${mm}-${dd}`;

                const ids = data.Subjects.split(",").map(Number); // [1,3,2]
                const defaultValues = options.filter(opt => ids.includes(Number(opt.value)));
                setSelected(defaultValues);
                document.querySelector("input[name='AddressN']").value = data.AddressN;
                document.querySelector("input[name='Religious']").value = data.Religious;
                document.querySelector("select[name='AcademicYear']").value = data.AcademicYear;
                document.querySelector("select[name='Classes']").value = data.ClassName;
                document.querySelector("select[name='Gender']").value = data.Gender;
                document.querySelector("input[name='DateOfBirth']").value = formatted;


            }
        }
        catch (error) {

            alert("Failed to get student.");
        }
    }


    const SubmitForm = async (e) => {

        debugger
        // e.preventDefault();
        // var form =e.target;
        // var formdata=new FormData(form);
        const SelectSubject = selected.map(s => s.value).toString();

        e.preventDefault();
        const form = document.querySelector("form");
        const formdata = new FormData(form);

        if (formdata.get("St_Name") === "" || formdata.get("FatherName") === "" || formdata.get("AcademicYear") === "" || formdata.get("AcademicYear") === "0"
            || formdata.get("ClassName") === "" || formdata.get("ClassName") === "0" || formdata.get("DateOfBirth") === "" || SelectSubject === "" || SelectSubject === null
            || formdata.get("AddressN") === "" || formdata.get("Gender") === "" || formdata.get("Gender") === "0" || formdata.get("Religious") === "") {
            alert("Please Fill Required field");
            return;
        }


        const payload = {
            std: {
                StdId: localStorage.getItem("StudentId"),
                St_Name: formdata.get("St_Name"),
                FatherName: formdata.get("FatherName"),
                ProfileImage: fileName + "|" + fileBase64
            },
            spp: {
                StdId: localStorage.getItem("StudentId"),
                AcademicYear: formdata.get("AcademicYear"),
                ClassName: formdata.get("Classes"),
                DateOfBirth: formdata.get("DateOfBirth"),
                Subjects: SelectSubject,
                AddressN: formdata.get("AddressN"),
                Gender: formdata.get("Gender"),
                Religious: formdata.get("Religious"),
                Createdby: localStorage.getItem("StudentId")
            }
        }

        try {
            const response = await fetch(
                "http://localhost:44304/api/UserPanel/UpdateProfile",
                {
                    method: "Post",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify(payload),
                }
            );
            const data = await response.json();
            console.log("Saved successfully:", data);
           if(data.Code=="200")
            {
            showAlert(data.Message);
            }
            else
            {
                showError(data.Message)
            }
            hadleDataofStudent();
        }
        catch (error) {
            alert("Error : " + error.Message);
        }


    }

    var hadleAttendanceOfStudent = async () => {

        try {
            const response = await fetch(
                "http://localhost:44304/api/Attendance/GetTodayAttendanceData/" + localStorage.getItem("StudentId") + "",
                { method: "Get" },
            )

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
debugger
            const data = await response.json();

            SetAttendance(data.Table[0]);                   
         //alert(data.Table[0].Intime)
        }
        catch (error) {

            alert("Failed to get student.");
        }
    }

    const HandelAttendace = async () => {
        let now = new Date();

        // Full datetime (C# will parse ISO string easily)
        let datetime = now.toISOString();  // "2025-09-17T12:34:56.000Z"

        // Only time (HH:mm:ss)
        let timeOnly = now.toTimeString().split(" ")[0]; // "12:34:56"
        var datas = {
            StudentKey: localStorage.getItem("StudentId"),
            AcademicYear: document.querySelector("select[name='AcademicYear']").value,
            Attendancedate: datetime,
            Intime: timeOnly,
            CreatedBy: localStorage.getItem("StudentId"),
        }
try{
        const response=await fetch("http://localhost:44304/api/Attendance/SaveAttendance",
            {
                method:"Post",
                headers:{
                         "content-type": "application/json"
                },
                body: JSON.stringify(datas),
            }

        );
        const data = await response.json();
        debugger
            console.log("Saved successfully:", data);
            if(data.Code=="200")
            {
            showAlert(data.Message);
            }
            else
            {
                showError(data.Message)
            }
            //alert(data.Message);
            hadleAttendanceOfStudent();
    }
    catch(error)
    {
        alert(error.Message);
    }

}
    useEffect(() => {
        hadleDataofStudent();
        hadleProfileDataofStudent();
        hadleAttendanceOfStudent()

    }, []);

return(
<Layout>
<style>
    {`
        
       .PhotoSection {width: 22%;
    height: auto;
    background: #e9e2e2;
    border-radius: 11px;
   padding:5px;
    margin-left: 30px;
    float: left;
    
    }
    .markAttendace{
        float: right;
    margin-right: 26px;
    height: 40px;
    padding: 11px;
    border: none;
    background: #388738;
    color: white;
    box-shadow: 1px 2px 10px 1px black;
    }
.MainSection
{
    width: 61%;
    height: auto;
    background: #e9e2e2;
    border-radius: 11px;
    padding: 5px;
    margin-left: 30px;
    float: left;
    margin-bottom:90px;
}


   .PhotoSection img {
    height: 100px;
    width: 100px;
    border-radius: 50%;

    margin-left: 30%;
    margin-top: 10%;
    border: 5px solid white;
}
     .PhotoSection strong{
     margin-left:20%;
    line-height:25px
     }
    .clearScreen
    {
    height:20px;
    }
    .formSection{
    margin:10px;
    width:100%;
    
    }
    .tctHeaderSecion{
    width:33%;
    float:left;
   
    }
    .FieldSection{
    width:60%;
    float:left;
    }
    .NewformSection
    {margin:4%  
    }

.profileinput{
    border: 1px solid pink;
    outline: none;
    height: 25px;
    margin-left: 20%;
    padding: 2px;
    margin-top: 10px;
    border-radius: 9px; 
    background:transparent;
    text-align: center; 
}

    `}
</style>
    <div >
        <h1>User Profile <button onClick={HandelAttendace} className="markAttendace"> {Attendace?.Intime ==null? "In Time Attendance":"Outime Attendance"}</button> </h1>
            <div className="PhotoSection">
               
                <img src={`http://localhost:44304${student?.ProfileImage}`} />
                <br />
                 <input type="text" value={student?.St_Name} readOnly className="profileinput"  />
                 <input type="text" value={student?.FatherName} readOnly className="profileinput" />
                 <input type="text" value={student?.SchoolName} readOnly className="profileinput" />
                 <input type="text" value={student?.BoardName} readOnly className="profileinput" />
             
                <div className="clearScreen"></div>
            </div>

            <div className="MainSection">
                <div className="NewformSection">
                <form>
                     <div  className="tctHeaderSecion">
                        <br />
                        <strong> Name</strong>
                    </div>
                     <div className="FieldSection">
                        <input type="text"  name="St_Name" className="input"></input>
                    </div>
                     <div className="tctHeaderSecion">
                        <br />
                        <strong>Father Name</strong>
                    </div>
                     <div className="FieldSection">
                        <input type="text" name="FatherName" className="input"></input>
                    </div>
                    <div className="tctHeaderSecion">
                        <br />
                        <strong>Profile</strong>
                    </div>
                     <div className="FieldSection">
                        <input type="file" accept="image/*" name="ProfileImage"  onChange={handleFileChange} className="input"></input>
                        </div>
                        <div className="tctHeaderSecion">
                            <br />
                            <strong>Academic Year</strong>
                        </div>

                        <div className="FieldSection">
                            <select className="input" name="AcademicYear" >
                                <option>Select Here..</option>
                                <option value="2025-26">2025-26</option>
                                <option value="2026-27">2026-27</option>
                                
                            </select>
                        </div>

                    <div className="tctHeaderSecion">
                        <br />
                        <strong>Class Name</strong>
                    </div>

                    <div className="FieldSection">
                        <select  className="input" name="Classes">
                            <option>Select Here..</option>
                            <option>9</option>
                            <option>10</option>
                            <option>11</option>
                            <option>12</option>
                        </select>
                    </div>
                    <div className="tctHeaderSecion">
                        <br />
                        <strong>Date of Birth</strong>
                    </div>
                    <div className="FieldSection">
                        <input type="date" name="DateOfBirth" className="input"></input>
                    </div>
                    <div className="tctHeaderSecion">
                        <br />
                        <strong>Subject</strong>
                    </div>
                    <div className="FieldSection">
                        
                        <Select className="input" name="Subjects"  options={options}  isMulti  value={selected} onChange={setSelected} placeholder="Choose subjects..."  />
                           

                    </div>
                    <div className="tctHeaderSecion">
                        <br />
                        <strong>Address</strong>
                    </div>
                    <div className="FieldSection">
                        <input type="text" name="AddressN" className="input"></input>
                    </div>
                    <div className="tctHeaderSecion">
                        <br />
                        <strong>Gender</strong>
                    </div>
                    <div className="FieldSection">
                        <select className="input" name="Gender" >
                                <option>Select Here..</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                
                            </select>
                    </div>
                    <div className="tctHeaderSecion">
                        <br />
                        <strong>Religion</strong>
                    </div>
                    <div className="FieldSection">
                        <input type="text" name="Religious" className="input"></input>
                    </div>
                    <div className="clearScreen"></div>
                   <button className="btnSubmin fl-end" onClick={SubmitForm} >Submit</button>
                </form>
                
                </div>
            </div>

    </div>
</Layout>

)

}
export default UserProfile;
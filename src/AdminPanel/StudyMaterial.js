import React, { useState, useEffect } from "react";
import Layout from "../Layout";
import { useNavigate, useParams } from "react-router-dom";
import StudentMarksAct from "../StudentMarks";
function StudyMaterial()
{
 const [MaterialKeys,SetMaterialKey]=useState('');
 const [fileName, setFileName] = useState("");
 const [fileBase64, setFileBase64] = useState("");
 const [AllMaterial,setAllMaterial]=useState([]);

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


    const handleSubmit = async (e) => {
debugger
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const datas = {
            MaterailKey: MaterialKeys === "" ? 0 : MaterialKeys,
            BoardName: formData.get("BoardName"),
            Title: formData.get("Title"),
            CreatedBy:localStorage.getItem("Userkey"),
            Remark: formData.get("Remark"),
            DocFile: fileName + "|" + fileBase64,
        }

        if (formData.get("BoardName") === "" || formData.get("Title") === "" ) {
             alert("All Field Required !!");
            return;
        }
            if( (fileName === null || fileName === "") && MaterialKeys === "" ){

            alert("All Field Required !!");
            return;
            }

       

        try {
            const response = await fetch(
                "http://localhost:44304/api/StudyMaterial/SaveStudyMaterial",
                {
                    method: "Post",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify(datas),
                }
            );
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log("Saved successfully:", data);
            alert(data.Message);
             GetAlldata();
            form.reset();
        }
        catch (error) {
            alert("Error :", error.Message);
        }


    }

    const GetAlldata=async()=>
    {
      
        try{
            const response=await fetch(
              "http://localhost:44304/api/StudyMaterial/GetallMaterialData/"+localStorage.getItem("Userkey")+"",  
            )
debugger
            const data = await response.json();
            setAllMaterial(data);
        }
        catch(error)
        {
            debugger
            alert("Error : "+error);
        }
    }

const EditStudyMaterial=async(AllMaterial)=>{
debugger
document.querySelector("input[name='Title']").value=AllMaterial.Title;
document.querySelector("input[name='BoardName']").value=AllMaterial.BoardName;
document.querySelector("textarea[name='Remark']").value=AllMaterial.Remark;
let result = AllMaterial.DocFile.replace("/StudyMaterial/", "");
document.getElementById("filename").innerHTML=result;
//document.querySelector("input[name='DocFile']").file.name=AllMaterial.DocFile;
SetMaterialKey(AllMaterial.MaterailKey)

}

const ActiveInactive=async(id)=>{
 try{
            const response=await fetch(
              "http://localhost:44304/api/StudyMaterial/ActiveDeactive/"+id+"",  
            )
debugger
            const data = await response.json();
             GetAlldata();
            alert(data.Message)

        }
        catch(error)
        {
            debugger
            alert("Error : "+error);
        }
}

useEffect(() => {
  GetAlldata();
}, []);

return(
<Layout>
<div  className="xyz">
<h1>Admin Study  Material</h1>
            <form onSubmit={handleSubmit}>
                <div className="DetailSection">
                    <label>Title :</label>
                    <input type="text" name="Title" className="input" />
                </div>
                <div className="DetailSection">
                    <label>Board :</label>
                    <input type="text" name="BoardName" className="input" />
                </div>
                <div className="DetailSection">
                    <label>Upload File :</label>
                    <input type="file" name="DocFile" className="input"  onChange={handleFileChange} />
                    <span id="filename"></span>
                </div>
                <div className="DetailTextare">
                    <label>Remark :</label>
                    <br />
                    <textarea className="Textarea" name="Remark"></textarea>
                </div>
                
                    <button type="submit" className="btnSubmin">Submit</button>
                
            </form>
<div className="SecRecord">
     <h3>Study Material:</h3>
                <table border="1">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Board</th>
                            <th>Remark</th>
                            <th>Doc File</th>
                            <th>Created On</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {AllMaterial.map((std) => (
                            <tr key={std.MaterailKey}>
                                <td>{std.Title}</td>
                                <td>{std.BoardName}</td>
                                <td>{std.Remark}</td>
                                <td><a className="AnchorSubmit" href={`http://localhost:44304${std.DocFile}`} target="_blank">View</a> </td>
                                <td>{std.createdDate}</td>
                                <td>
                                    <button className="BtnEdit" onClick={()=>EditStudyMaterial(std)}>Edit</button>
                                    <button className={std.ActiveSt==="Inactive"?"BtnSuccess":"BtnDelete"} onClick={()=>ActiveInactive(std.MaterailKey)}>{std.ActiveSt==="Inactive"?"Active":"inActive"}</button>
                                </td>

                            </tr>


                        ))}
                    </tbody>
                </table>
     </div>


</div>

</Layout>

)


}
export default StudyMaterial;



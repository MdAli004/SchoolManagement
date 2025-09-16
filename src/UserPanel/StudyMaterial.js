
import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../UserLayout";

function UserStudyMaterial()
{
const [AllMaterial,setAllMaterial]=useState([]);
    const GetAlldata=async()=>
    {
      
        try{
            const response=await fetch(
              "http://localhost:44304/api/StudyMaterial/GetallMaterialDataBoardWise/"+localStorage.getItem("BoardName")+"",  
            )

            const data = await response.json();
            setAllMaterial(data);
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
<div  className="">
<h1>User Study  Material</h1>


<div className="SecRecord">
     <h3>Study Material List:</h3>
                <table border="1">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Board</th>
                            <th>Remark</th>
                            <th>Doc File</th>
                            <th>Created On</th>
                        </tr>
                    </thead>
                    <tbody>
                        {AllMaterial.map((std) => (
                            <tr key={std.MaterailKey}>
                                <td>{std.Title}</td>
                                <td>{std.BoardName}</td>
                                <td>{std.Remark}</td>
                                <td><a  href={`http://localhost:44304${std.DocFile}`} target="_blank">View</a> </td>
                                <td>{std.createdDate}</td>
                            </tr>


                        ))}
                    </tbody>
                </table>
     </div>


</div>

</Layout>

)


}
export default UserStudyMaterial;

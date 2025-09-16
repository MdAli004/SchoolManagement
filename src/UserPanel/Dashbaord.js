import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../UserLayout";
import { useParams,useNavigate } from "react-router-dom";
import imagess from "../Media/attendance.png"
function UserDashbaord()
{

    return (

        <Layout>
            <style>
                {`
    
    .Card{
        height: 150px;
    width: 24%;
    display: flex;
    background: #f1dee2;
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
width:100%}.Con strong
{
    font-size: 22px;
    line-height: 3;
}
    `}
            </style>
            <div >
                <h4> Dashboard <span className="float-end">Welcome : {localStorage.getItem("UserName")}</span> </h4>
            </div>
            <div className="DetailSection">
                <label>Academic Year</label>
                <select className="input" name="AcademicYear"  >
                    <option>Select Here..</option>
                    <option value="2025-26">2025-26</option>
                    <option value="2026-27">2026-27</option>

                </select>
            </div>

            <div>
                <div className="Card">
                    <a>
                        <div className="icon card-body">
                            <img className="icon-Image" src={imagess} />
                        </div>
                        <div className="Con card-body">
                            <strong>Attendance</strong>
                        </div>
                    </a>

                </div>
                <div className="Card">
                    <a>
                        <div className="icon card-body">
                            <img className="icon-Image" src={imagess} />
                        </div>
                        <div className="Con card-body">
                            <strong>Study Material</strong>
                        </div>
                    </a>
                </div>
                <div className="Card">
                    <a>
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

        </Layout>

    );



}
export default UserDashbaord;
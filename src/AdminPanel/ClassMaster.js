import React, { useState, useEffect } from "react";
import Layout from "../Layout";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";

function ClassMaster()
{
const HandelSubmit=async(e)=>{
    e.preventDefault();

}

    return (
        <Layout>
            <div >
                <h1>Class Master</h1>
                <form onSubmit={HandelSubmit}>

                        <div className="DetailSection">
                            <label>Subject:</label>
                            <input type="text" name="subject" className="input" />
                        </div>
                        <button className="btnSubmin">Submit</button>
                </form>
                
            </div>
        </Layout>
    )


}
export default ClassMaster;
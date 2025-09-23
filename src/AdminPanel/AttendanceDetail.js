import { type } from "@testing-library/user-event/dist/type";
import React, { useState, useEffect } from "react";
import Layout from "../Layout";
import { useParams, useNavigate } from "react-router-dom";
import Select from "react-select";
import swal from "sweetalert";

function GetAllAttendanceDetail() {
     const [students, setStudents] = useState([]);
     const [selectedStudent, setSelectedStudent] = useState("");
    const [filterTypes, setFilterType] = useState("YearWise");
    const [Monthlydata, SetMonthly] = useState([]);
    const [YearlyData, SetYearly] = useState([]);
    const [isShow, setIsShow] = useState(false);
    const showAlert = (msg) => {
        swal("Dear " + localStorage.getItem("UserName") + " !", msg, "success");
    };

    const showError = (err) => {
        swal("Oops !", err, "error");

    }

 const handleStudentData = async () => {
    try {
      const response = await fetch("http://localhost:44304/api/StudentMaster/ForDropdown");
      if (!response.ok) throw new Error("Failed to fetch students");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

    const setFiltersOption = () => {

        var filterType = document.querySelector("select[name='FilterType']").value;


        if (filterType == "YearWise") {
            setIsShow(!isShow)
        }
        else {
            setIsShow(true)

        }

    }

    const handleFilter = async () => {
        debugger
        var filterType = document.querySelector("select[name='FilterType']").value;
        var AcaedmicYear = document.querySelector("select[name='AcademicYear']").value;
        var Month = document.querySelector("select[name='Month']").value;
        var stname = document.querySelector("select[name='stname']").value;
        var Urls = "";
        setFilterType(filterType)
        if (filterType == "YearWise") {

            document.querySelector("select[name='Month']").value = "0";
            Urls = "http://localhost:44304/api/Attendance/GetStudentYearlyData/" + stname + "/" + AcaedmicYear + "/" + 0;
        }
        else {
            Urls = "http://localhost:44304/api/Attendance/GetStudentMonthlyData/" + stname + "/" + AcaedmicYear + "/" + Month;

        }
        try {
            const response = await fetch(Urls,
                {
                    method: "Get",
                }
            );
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const ddata = await response.json();
            if (filterType === "YearWise") {
                SetYearly(ddata.Table);
            } else {
                SetMonthly(ddata.Table);
            }

        }
        catch (error) {
            showError("Something Error : " + error);
        }

    }




    useEffect(() => {
           handleStudentData()


        }, []);

    return (
        <Layout>
            <div >
                <h2>Attendance Detail</h2>

                <div className="">

 <div className="DetailSection25">
                            <label>Student Name:</label>
                            <select name="stname" className="input" value={selectedStudent} onChange={(e) => setSelectedStudent(e.target.value)}>
                                <option value="0">-- Select Student --</option>
                                {students.map((stu) => (
                                    <option key={stu.StdId} value={stu.StdId}>
                                        {stu.St_Name}
                                    </option>
                                ))}
                            </select>
                            
                        </div>

                    <div className="DetailSection25">
                        <label>Academic Year</label>
                        <select className="input" name="FilterType" onChange={setFiltersOption} >


                            <option value="YearWise">Year Wise</option>
                            <option value="MonthWise">Month Wise</option>
                        </select>
                    </div>
                    <div className="DetailSection25">
                        <label>Academic Year</label>
                        <select className="input" name="AcademicYear"  >

                            <option value="2025-26">2025-26</option>
                            <option value="2026-27">2026-27</option>

                        </select>
                    </div>
                    <div className="DetailSection25" style={{ display: isShow ? "" : "none" }}>
                        <label>Academic Year</label>
                        <select className="input" name="Month"  >

                            <option value="0">-- Select --</option>
                            <option value="1">January</option>
                            <option value="2">February</option>
                            <option value="3">March</option>
                            <option value="4">April</option>
                            <option value="5">May</option>
                            <option value="6">June</option>
                            <option value="7">July</option>
                            <option value="8">August</option>
                            <option value="9">September</option>
                            <option value="10">October</option>
                            <option value="11">November</option>
                            <option value="12">December</option>

                        </select>
                    </div>
                    <div className="DetailSection25">
                        <button className="btnSubmin" onClick={handleFilter}>Get Data</button>
                    </div>


                </div>
            </div>
            <div>
                {filterTypes == "MonthWise" ?
                    <table border="1" style={{ borderCollapse: "collapse", width: "100%", marginLeft: "-5px" }}>
                        <thead>
                            <tr>

                                <th>Student Name</th>
                                <th>Month Name</th>
                                <th>Day 1</th>
                                <th>Day 2</th>
                                <th>Day 3</th>
                                <th>Day 4</th>
                                <th>Day 5</th>
                                <th>Day 6</th>
                                <th>Day 7</th>
                                <th>Day 8</th>
                                <th>Day 9</th>
                                <th>Day 10</th>
                                <th>Day 11</th>
                                <th>Day 12</th>
                                <th>Day 13</th>
                                <th>Day 14</th>
                                <th>Day 15</th>
                                <th>Day 16</th>
                                <th>Day 17</th>
                                <th>Day 18</th>
                                <th>Day 19</th>
                                <th>Day 20</th>
                                <th>Day 21</th>
                                <th>Day 22</th>
                                <th>Day 23</th>
                                <th>Day 24</th>
                                <th>Day 25</th>
                                <th>Day 26</th>
                                <th>Day 27</th>
                                <th>Day 28</th>
                                <th>Day 29</th>
                                <th>Day 30</th>
                                <th>Day 31</th>

                            </tr>
                        </thead>
                        <tbody>
                            {Monthlydata.map((row) => (
                                <tr key={row.StudentKey}>




                                    <td>{row.St_Name}</td>

                                    <td>{row.MonthName}</td>
                                    <td>{row.day1}</td>
                                    <td>{row.day2}</td>
                                    <td>{row.day3}</td>
                                    <td>{row.day4}</td>
                                    <td>{row.day5}</td>
                                    <td>{row.day6}</td>
                                    <td>{row.day7}</td>
                                    <td>{row.day8}</td>
                                    <td>{row.day9}</td>
                                    <td>{row.day10}</td>
                                    <td>{row.day11}</td>
                                    <td>{row.day12}</td>
                                    <td>{row.day13}</td>
                                    <td>{row.day14}</td>
                                    <td>{row.day15}</td>
                                    <td>{row.day16}</td>
                                    <td>{row.day17}</td>
                                    <td>{row.day18}</td>
                                    <td>{row.day19}</td>
                                    <td>{row.day20}</td>
                                    <td>{row.day21}</td>
                                    <td>{row.day22}</td>
                                    <td>{row.day23}</td>
                                    <td>{row.day24}</td>
                                    <td>{row.day25}</td>
                                    <td>{row.day26}</td>
                                    <td>{row.day27}</td>
                                    <td>{row.day28}</td>
                                    <td>{row.day29}</td>
                                    <td>{row.day30}</td>
                                    <td>{row.day31}</td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                    :

                    <table border="1">
                        <thead>
                            <tr>
                                <th>Student Name</th>
                                <th>Academic Year</th>
                                <th>January</th>
                                <th>February</th>
                                <th>March</th>
                                <th>April</th>
                                <th>May</th>
                                <th>June</th>
                                <th>July</th>
                                <th>August</th>
                                <th>September</th>
                                <th>October</th>
                                <th>November</th>
                                <th>December</th>
                            </tr>
                        </thead>
                        <tbody>
                            {YearlyData.map((dta)=>
                             <tr key={dta.StudentKey}>
                                <td>{dta.St_Name}</td>
                                <td>{dta.AcademicYear}</td>
                                <td>{dta.January}</td>
                                <td>{dta.February}</td>
                                <td>{dta.March}</td>
                                <td>{dta.April}</td>
                                <td>{dta.May}</td>
                                <td>{dta.June}</td>
                                <td>{dta.July}</td>
                                <td>{dta.August}</td>
                                <td>{dta.September}</td>
                                <td>{dta.October}</td>
                                <td>{dta.November}</td>
                                <td>{dta.December}</td>
                                
                             </tr>
                            )}

                           
                        </tbody>
                    </table>
                }
            </div>




        </Layout>
    );
}
export default GetAllAttendanceDetail;

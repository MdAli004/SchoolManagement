import logo from './logo.svg';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Layout from "./Layout";
import StudendRegistration  from "./StudendRegistration";
import StudentMarksAct from "./StudentMarks";
import GetReportData from "./getStudentReport";
import Login from "./Login";
import UserDashboard from './UserDashboard';
import StudyMaterial from './AdminPanel/StudyMaterial';
import UserStudyMaterial from "./UserPanel/StudyMaterial";
import UserChangePassword from './UserPanel/ChangePassword';
import UserProfile from './UserPanel/UserProfile';
import ClassMaster from './AdminPanel/ClassMaster';
import MCQQuestions from './AdminPanel/MCQQuestion';
import AllMCQPaper from './UserPanel/AllMCQPaper';
import AllMCQPaperDetail from './UserPanel/MCQPaperDetail';
import MCQResult from './UserPanel/MCQResult';
import UserDashbaord from './UserPanel/Dashbaord';
import FeeData from './UserPanel/FeeDetails';
import GetAttendanceDetail from './UserPanel/AttendanceDetail';
import GetAllAttendanceDetail from './AdminPanel/AttendanceDetail';
import GetAllStudentAttendanceDetail from './AdminPanel/AttendanceDetail';
import DailyTask from './AdminPanel/DailyTask';
import GetSubmittedDetail from './AdminPanel/GetsubmittedTask';
function HomePage() {
  const navigate = useNavigate();

  return (


    <div className="MainHeader">
      <style>
  {`
  .MainHeader{
   height: 300px;
    width: 319px;
    margin-top: 10%;
    padding: 10px;
    margin-left: 37%;
    background: linear-gradient(98deg, #56bda6, #dd79d5);
        box-shadow: 29px 37px 135px 57px;
  }
.MainHeader button
{
border: none;
    outline: none;
    height: 30px;
    box-shadow: 3px 3px 10px 0px;
    background: transparent;
    color: black;
    border-radius: 5px;
    margin: 27px;
    margin-top: -5px;
    cursor: pointer;
}
  `}
</style>
      <h1>Welcome</h1>
      <p>this is my first Practice and if you want to registration</p>
      <button onClick={() => navigate('/StudendRegistration')}>Go to Registration</button>
      <button onClick={() => navigate("/StudentMarks")}>Add Marks</button>
    </div>
  );
}

function App() {
  return (
    <Router>
     
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/StudendRegistration" element={<StudendRegistration />} />
        <Route path="/StudentMarks" element={<StudentMarksAct />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/getStudentReport/:id" element={<GetReportData />} />
        <Route path="/UserDashboard" element={<UserDashboard />} />
        <Route path="/admin/studycomponents" element={<StudyMaterial />} />
        <Route path="/user/studycomponents" element={<UserStudyMaterial />} />
        <Route path="/user/Update-Password" element={<UserChangePassword />} />
        <Route path="/user/Profile" element={<UserProfile />} />
        <Route path='/Admin/Master=Class' element={<ClassMaster />} />
        <Route path='/Admin/MCQ' element={<MCQQuestions />} />
        <Route path='/User/MCQ-Paper' element={<AllMCQPaper />} />
        <Route path='/User/MCQ-Paper-Detail/:paperKey' element={<AllMCQPaperDetail />}/>
        <Route path='/User/MCQ-Result-Detail/:paperKey/:studentId' element={<MCQResult />}/>
        <Route path='/User/User-Dashboard' element={<UserDashbaord />} />
        <Route path='/User/Fee-Details' element={<FeeData />} />
        <Route path='/User/User-Attendance-Details' element={<GetAttendanceDetail />} />
        <Route path="/Admin/Student-Attendance-Details" element={<GetAllStudentAttendanceDetail />} />
        <Route path='/Admin/Add-Daily-Task' element={<DailyTask />} />
        <Route path='/Admin/Get-All-Submitted-task/:TaskKey' element={<GetSubmittedDetail />} />
      </Routes>
     
    </Router>
  );

}

export default App;

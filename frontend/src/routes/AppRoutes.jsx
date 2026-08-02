import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import Users from "../pages/Users/Users";
import Clients from "../pages/Clients/Clients";
import Projects from "../pages/Projects/Projects";
import Workers from "../pages/Workers/Workers";
import Tasks from "../pages/Tasks/Tasks";
import Attendance from "../pages/Attendance/Attendance";
import Reports from "../pages/Reports/Reports";
import AttendanceReport from "../pages/Reports/AttendanceReport";
import WorkerReport from "../pages/Reports/WorkerReport";
import ProjectReport from "../pages/Reports/ProjectReport";
import TaskReport from "../pages/Reports/TaskReport";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Login */}
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                {/* Protected Pages */}
                <Route
                    element={
                        <ProtectedRoute>
                            <MainLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/clients" element={<Clients />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/workers" element={<Workers />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/attendance" element={<Attendance />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/reports/attendance" element={<AttendanceReport />} />
                    <Route path="/reports/workers" element={<WorkerReport />} />
                    <Route path="/reports/projects" element={<ProjectReport />} />
                    <Route path="/reports/tasks" element={<TaskReport />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
export default AppRoutes;
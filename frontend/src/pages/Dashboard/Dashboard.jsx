import NotificationCard from "../../components/Dashboard/NotificationCard";
import RecentTasks from "../../components/Dashboard/RecentTasks";
import RecentProjects from "../../components/Dashboard/RecentProjects";
import AttendanceChart from "../../components/Dashboard/AttendanceChart";
import ProjectStatusChart from "../../components/Dashboard/ProjectStatusChart";
import TaskStatusChart from "../../components/Dashboard/TaskStatusChart";
import DashboardCard from "../../components/Dashboard/DashboardCard";
import {
  FaUsers,
  FaUserTie,
  FaBuilding,
  FaTasks,
  FaCalendarCheck
} from "react-icons/fa";
import { FaDiagramProject } from "react-icons/fa6";

import { useEffect, useState } from "react";
import api from "../../services/api";

function Dashboard() {

  const [dashboard, setDashboard] = useState({
    totalProjects: 0,
    totalUsers: 0,
    totalWorkers: 0,
    totalClients: 0,
    totalTasks: 0,
    todayAttendance: 0,

    projectStatus: [],
    taskStatus: [],
    monthlyAttendance: [],
    recentProjects: [],
    recentTasks: [],
    notifications: []
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {

      const res = await api.get("/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setDashboard(res.data);

    } catch (err) {
      console.error("Dashboard Error:", err);
    }
  };

  return (
    <div className="container-fluid p-4">
      <h2>Dashboard</h2>
      <hr />
      <div className="row">
        <DashboardCard
          title="Users"
          value={dashboard.totalUsers}
          icon={<FaUsers size={40} />}
          bgColor="primary"
        />

        <DashboardCard
          title="Workers"
          value={dashboard.totalWorkers}
          icon={<FaUserTie size={40} />}
          bgColor="success"
        />

        <DashboardCard
          title="Clients"
          value={dashboard.totalClients}
          icon={<FaBuilding size={40} />}
          bgColor="warning"
          textColor="dark"
        />

        <DashboardCard
          title="Projects"
          value={dashboard.totalProjects}
          icon={<FaDiagramProject size={40} />}
          bgColor="info"
        />

        <DashboardCard
          title="Tasks"
          value={dashboard.totalTasks}
          icon={<FaTasks size={40} />}
          bgColor="danger"
        />

        <DashboardCard
          title="Today's Attendance"
          value={dashboard.todayAttendance}
          icon={<FaCalendarCheck size={40} />}
          bgColor="dark"
        />
      </div>
      <div className="row">

        <div className="col-lg-6">
          <ProjectStatusChart
            data={dashboard.projectStatus}
          />
        </div>

        <div className="col-lg-6">
          <TaskStatusChart
            data={dashboard.taskStatus}
          />
        </div>

      </div>
      {/* Attendance */}
      <div className="row">
        <div className="col-12">
          <AttendanceChart
            data={dashboard.monthlyAttendance}
          />
        </div>
      </div>

      {/* Recent Projects */}
      <div className="row">
        <div className="col-12">
          <RecentProjects
            data={dashboard.recentProjects}
          />
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="row">
        <div className="col-12">
          <RecentTasks
            data={dashboard.recentTasks}
          />
        </div>
      </div>

      {/* Notifications */}
      <div className="row">
        <div className="col-12">
          <NotificationCard
            data={dashboard.notifications}
          />
        </div>
      </div>

    </div>
  );
}

export default Dashboard; 
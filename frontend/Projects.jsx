import EditProjectModal from "./EditProjectModal";
function Projects() {
    const [showModal, setShowModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [projects, setProjects] = useState([]);
    {editModal && selectedProject && (
    <EditProjectModal
        project={selectedProject}
        onSuccess={() => {
            loadProjects();
            setEditModal(false);
        }}
        onClose={() => setEditModal(false)}
    />
)}
    useEffect(() => {
        loadProjects();
    }, []);
    const loadProjects = async () => {
        // Your existing code
    };
    // 👇 ADD THIS HERE
    const deleteProject = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );
        if (!confirmDelete) return;
        try {
            const token = localStorage.getItem("token");
            await api.delete(`/projects/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Project Deleted Successfully");
            loadProjects();
        } catch (err) {
            console.log(err);
            alert(
                err.response?.data?.error ||
                err.response?.data?.message ||
                "Unable to Delete Project"
            );
        }
    };
    return (
        <div className="container-fluid">
            {/* Rest of your page */}
        </div>
    );
}

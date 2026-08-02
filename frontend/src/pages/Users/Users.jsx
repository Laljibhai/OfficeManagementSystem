import { useEffect, useState } from "react";
import api from "../../services/api";
import AddUserModal from "./AddUserModal";
import EditUserModal from "./EditUserModal";
function Users() {
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editModal, setEditModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
const usersPerPage = 5;
    useEffect(() => {
        loadUsers();
    }, []);
    // =============================
    // Load Users
    // =============================
    const loadUsers = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await api.get("/users", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setUsers(res.data);
        } catch (err) {
            console.log(err);
        }
    };
    // =============================
    // Delete User
    // =============================
    const deleteUser = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );
        if (!confirmDelete) return;
        try {
            const token = localStorage.getItem("token");
            await api.delete(`/users/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("User deleted successfully");
            loadUsers();
        } catch (err) {
            console.log(err);
            alert(
                err.response?.data?.message ||
                "Unable to delete user"
            );
        }
    };
    const filteredUsers = users.filter((user) => {
        return (
            user.full_name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase()) ||
            user.mobile.includes(search) ||
            user.role_name.toLowerCase().includes(search.toLowerCase())
        );
    });
    // =============================
// Pagination
// =============================
const indexOfLastUser = currentPage * usersPerPage;
const indexOfFirstUser = indexOfLastUser - usersPerPage;
const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
);
const totalPages = Math.ceil(
    filteredUsers.length / usersPerPage
);
    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2>Users</h2>
                <button
                    className="btn btn-success"
                    onClick={() => setShowModal(true)}
                >
                    + Add User
                </button>
            </div>
            {/* Add User Modal */}
            {showModal && (
                <AddUserModal
                    onSuccess={() => {
                        loadUsers();
                        setShowModal(false);
                    }}
                    onClose={() => setShowModal(false)}
                />
            )}
            {/* Edit User Modal */}
            {editModal && selectedUser && (
                <EditUserModal
                    user={selectedUser}
                    onSuccess={() => {
                        loadUsers();
                        setEditModal(false);
                    }}
                    onClose={() => setEditModal(false)}
                />
            )}
            <div className="row mb-3">
                <div className="col-md-4">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="🔍 Search Name, Email, Mobile, Role..."
                        value={search}
                        onChange={(e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
}}
                    />
                </div>
            </div>
            <table className="table table-bordered table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th width="170">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.map((user) => (
                        <tr key={user.user_id}>
                            <td>{user.user_id}</td>
                            <td>{user.full_name}</td>
                            <td>{user.email}</td>
                            <td>{user.mobile}</td>
                            <td>{user.role_name}</td>
                            <td>
                                <span
                                    className={`badge ${user.is_active
                                        ? "bg-success"
                                        : "bg-danger"
                                        }`}
                                >
                                    {user.is_active
                                        ? "Active"
                                        : "Inactive"}
                                </span>
                            </td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => {
                                        setSelectedUser(user);
                                        setEditModal(true);
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() =>
                                        deleteUser(user.user_id)
                                    }
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
</table>
<div className="d-flex justify-content-between align-items-center mt-3">
    <div>
        Showing {filteredUsers.length} User(s)
    </div>
    <div>
        <button
            className="btn btn-secondary me-2"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
        >
            Previous
        </button>
        <span className="mx-2">
            Page {currentPage} of {totalPages || 1}
        </span>
        <button
            className="btn btn-secondary ms-2"
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(currentPage + 1)}
        >
            Next
        </button>
    </div>
</div>
</div>
);
}
export default Users;
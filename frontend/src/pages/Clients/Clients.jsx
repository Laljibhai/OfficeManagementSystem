import { useEffect, useState } from "react";
import api from "../../services/api";
import AddClientModal from "./AddClientModal";
import EditClientModal from "./EditClientModal";
function Clients() {
    const [clients, setClients] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedClientId, setSelectedClientId] = useState(null);
    useEffect(() => {
        loadClients();
    }, []);
    const loadClients = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await api.get("/clients", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log("API Response:", res.data);
            setClients(res.data);
            console.log("Clients State:", res.data);
            setClients(res.data);
        } catch (err) {
            console.log(err);
        }
    };
    const deleteClient = async (id) => {
        if (!window.confirm("Are you sure you want to delete this client?"))
            return;
        try {
            const token = localStorage.getItem("token");
            await api.delete(`/clients/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Client deleted successfully.");
            loadClients();
        } catch (err) {
            console.log(err);
            alert("Unable to delete client.");
        }
    };
    return (
        <div className="container-fluid">
            <div className="d-flex justify-content-between mb-3">
                <h2>Clients</h2>
                <button
                    className="btn btn-success"
                    onClick={() => setShowAddModal(true)}
                >
                    + Add Client
                </button>
            </div>
            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Client Name</th>
                        <th>Company</th>
                        <th>Mobile</th>
                        <th>City</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {clients.map(client => (
                        <tr key={client.client_id}>
                            <td>{client.client_id}</td>
                            <td>{client.client_name}</td>
                            <td>{client.company_name}</td>
                            <td>{client.mobile}</td>
                            <td>{client.city}</td>
                            <td>
                                <span className={`badge ${client.is_active ? "bg-success" : "bg-danger"}`}>
                                    {client.is_active ? "Active" : "Inactive"}
                                </span>
                            </td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => {
                                        setSelectedClientId(client.client_id);
                                        setShowEditModal(true);
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteClient(client.client_id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <AddClientModal
                show={showAddModal}
                onClose={() => setShowAddModal(false)}
                onClientAdded={loadClients}
            />
            <EditClientModal
                show={showEditModal}
                onClose={() => setShowEditModal(false)}
                clientId={selectedClientId}
                onClientUpdated={loadClients}
            />
        </div>
    );
}
export default Clients;
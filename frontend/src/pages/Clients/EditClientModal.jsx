import { useEffect, useState } from "react";
import api from "../../services/api";
function EditClientModal({ show, onClose, clientId, onClientUpdated }) {
    const [formData, setFormData] = useState({
        client_name: "",
        company_name: "",
        mobile: "",
        email: "",
        address: "",
        city: "",
        state: "",
        country: "",
        pin_code: "",
        gst_number: ""
    });
    useEffect(() => {
        if (show && clientId) {
            loadClient();
        }
    }, [show, clientId]);
    const loadClient = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await api.get(`/clients/${clientId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setFormData(res.data);
        } catch (err) {
            console.log(err);
        }
    };
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const updateClient = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await api.put(`/clients/${clientId}`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Client updated successfully.");
            onClientUpdated();
            onClose();
        } catch (err) {
            console.log(err);
            alert("Unable to update client.");
        }
    };
    if (!show) return null;
    return (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5>Edit Client</h5>
                        <button className="btn-close" onClick={onClose}></button>
                    </div>
                    <form onSubmit={updateClient}>
                        <div className="modal-body">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label>Client Name</label>
                                    <input
                                        className="form-control"
                                        name="client_name"
                                        value={formData.client_name || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>Company Name</label>
                                    <input
                                        className="form-control"
                                        name="company_name"
                                        value={formData.company_name || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>Mobile</label>
                                    <input
                                        className="form-control"
                                        name="mobile"
                                        value={formData.mobile || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>Email</label>
                                    <input
                                        className="form-control"
                                        name="email"
                                        value={formData.email || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-12 mb-3">
                                    <label>Address</label>
                                    <textarea
                                        className="form-control"
                                        name="address"
                                        value={formData.address || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label>City</label>
                                    <input
                                        className="form-control"
                                        name="city"
                                        value={formData.city || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label>State</label>
                                    <input
                                        className="form-control"
                                        name="state"
                                        value={formData.state || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-4 mb-3">
                                    <label>Country</label>
                                    <input
                                        className="form-control"
                                        name="country"
                                        value={formData.country || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>PIN Code</label>
                                    <input
                                        className="form-control"
                                        name="pin_code"
                                        value={formData.pin_code || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label>GST Number</label>
                                    <input
                                        className="form-control"
                                        name="gst_number"
                                        value={formData.gst_number || ""}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={onClose}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Update Client
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
export default EditClientModal;
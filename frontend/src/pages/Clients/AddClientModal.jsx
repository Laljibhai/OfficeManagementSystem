import { useState } from "react";
import api from "../../services/api";
function AddClientModal({ show, onClose, onClientAdded }) {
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
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            await api.post("/clients", formData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            alert("Client added successfully!");
            setFormData({
                client_name: "",
                contact_person: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                state: "",
                gst_number: ""
            });
            onClientAdded();
            onClose();
        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Unable to add client."
            );
        }
    };
    if (!show) return null;
    return (
        <div
            className="modal d-block"
            style={{ background: "rgba(0,0,0,0.5)" }}
        >
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Add Client</h5>
                        <button
                            className="btn-close"
                            onClick={onClose}
                        ></button>
                    </div>
                    <form onSubmit={handleSubmit}>
                        <div className="modal-body">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Client Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="client_name"
                                        value={formData.client_name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Company Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="company_name"
                                        value={formData.company_name}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Mobile</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-12 mb-3">
                                    <label className="form-label">Address</label>
                                    <textarea
                                        className="form-control"
                                        rows="2"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">City</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">State</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">GST Number</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="gst_number"
                                        value={formData.gst_number}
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
                                Save Client
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
export default AddClientModal;

old
import { useState } from "react";
import api from "../../services/api";

function EditUserModal({ user, onSuccess, onClose }) {

    const [full_name, setFullName] = useState(user.full_name);
    const [email, setEmail] = useState(user.email);
    const [mobile, setMobile] = useState(user.mobile);
    const [role_id, setRoleId] = useState(user.role_id || 1);

    const updateUser = async () => {

        try {

            const token = localStorage.getItem("token");

            await api.put(
                `/users/${user.user_id}`,
                {
                    role_id,
                    full_name,
                    email,
                    mobile
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("User Updated Successfully");

            onSuccess();

        } catch (err) {

            console.log(err);

            alert(
                err.response?.data?.message || "Update Failed"
            );

        }

    };

    return (

        <div className="modal d-block" style={{background:"rgba(0,0,0,.5)"}}>

            <div className="modal-dialog">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5>Edit User</h5>

                        <button
                            className="btn-close"
                            onClick={onClose}
                        ></button>

                    </div>

                    <div className="modal-body">

                        <input
                            className="form-control mb-2"
                            value={full_name}
                            onChange={(e)=>setFullName(e.target.value)}
                        />

                        <input
                            className="form-control mb-2"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                        />

                        <input
                            className="form-control mb-2"
                            value={mobile}
                            onChange={(e)=>setMobile(e.target.value)}
                        />

                    </div>

                    <div className="modal-footer">

                        <button
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={updateUser}
                        >
                            Update
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default EditUserModal;

________________________________________
new

import { useState } from "react";
import api from "../../services/api";

function EditUserModal({ user, onSuccess, onClose }) {

    const [full_name, setFullName] = useState(user.full_name);
    const [email, setEmail] = useState(user.email);
    const [mobile, setMobile] = useState(user.mobile);
    const [role_id, setRoleId] = useState(user.role_id || 1);

    const updateUser = async () => {

        try {

            const token = localStorage.getItem("token");

            await api.put(
                `/users/${user.user_id}`,
                {
                    role_id,
                    full_name,
                    email,
                    mobile
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("User Updated Successfully");

            onSuccess();
            onClose();

        } catch (err) {

            console.log(err);

            alert(
                err.response?.data?.message || "Update Failed"
            );

        }

    };

    return (

        <div
            className="modal d-block"
            style={{ background: "rgba(0,0,0,.5)" }}
        >

            <div className="modal-dialog">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5>Edit User</h5>

                        <button
                            className="btn-close"
                            onClick={onClose}
                        ></button>

                    </div>

                    <div className="modal-body">

                        <input
                            className="form-control mb-3"
                            placeholder="Full Name"
                            value={full_name}
                            onChange={(e) => setFullName(e.target.value)}
                        />

                        <input
                            className="form-control mb-3"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            className="form-control mb-3"
                            placeholder="Mobile"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                        />

                    </div>

                    <div className="modal-footer">

                        <button
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            className="btn btn-primary"
                            onClick={updateUser}
                        >
                            Update User
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default EditUserModal;
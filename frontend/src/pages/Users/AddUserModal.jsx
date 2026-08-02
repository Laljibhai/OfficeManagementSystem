import { useState } from "react";
import api from "../../services/api";
function AddUserModal({ onSuccess, onClose }) {
    const [role_id, setRoleId] = useState(1);
    const [full_name, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const saveUser = async () => {
        try {
            const token = localStorage.getItem("token");
            await api.post(
                "/users",
                {
                    role_id,
                    full_name,
                    email,
                    mobile,
                    password
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            alert("User Added Successfully");
            onSuccess();
            onClose();
        } catch (err) {
            console.log(err);
            alert(
                err.response?.data?.message || "Unable to Add User"
            );
        }
    };
    return (
<div className="modal d-block" style={{background:"rgba(0,0,0,.5)"}}>
<div className="modal-dialog">
<div className="modal-content">
<div className="modal-header">
<h5>Add User</h5>
<button
className="btn-close"
onClick={onClose}>
</button>
</div>
<div className="modal-body">
<input
className="form-control mb-2"
placeholder="Full Name"
value={full_name}
onChange={(e)=>setFullName(e.target.value)}
/>
<input
className="form-control mb-2"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>
<input
className="form-control mb-2"
placeholder="Mobile"
value={mobile}
onChange={(e)=>setMobile(e.target.value)}
/>
<input
type="password"
className="form-control mb-2"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>
</div>
<div className="modal-footer">
<button
className="btn btn-secondary"
onClick={onClose}>
Cancel
</button>
<button
className="btn btn-success"
onClick={saveUser}>
Save User
</button>
</div>
</div>
</div>
</div>
);
}
export default AddUserModal;
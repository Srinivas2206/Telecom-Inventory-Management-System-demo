import React, { useEffect, useState } from "react";
import api from "../services/api";

/*
AdminPanel:
- List users (create/delete)
- Reset demo state
- List suppliers (read only)
*/
export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const u = await api.listUsers();
    setUsers(u);
    const s = await api.listSuppliers();
    setSuppliers(s);
  }

  const handleCreateUser = async () => {
    const username = prompt("Name");
    const email = prompt("Email");
    const password = prompt("Password");
    const role = prompt("Role (admin/staff/user)", "user");
    if (!username || !email || !password) return alert("Missing fields");
    const res = await api.createUser({ username, email, password, role });
    if (!res.success) return alert(res.message);
    setUsers(await api.listUsers());
  };

  const handleDeleteUser = async (id) => {
    if (!confirm("Delete user?")) return;
    await api.deleteUser(id);
    setUsers(await api.listUsers());
  };

  const handleReset = async () => {
    if (!confirm("Reset demo data to defaults?")) return;
    await api.resetState();
    await load();
    alert("State reset");
  };

  return (
    <div className="container">
      <div className="card" style={{marginTop:20}}>
        <div className="header-row">
          <div>
            <h1 className="h1">Admin Panel</h1>
            <div className="h2">Manage users, view suppliers and reset demo data</div>
          </div>
        </div>

        <div className="row">
          <div className="col card">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <h3>Users</h3>
              <div>
                <button className="btn" onClick={handleCreateUser}>Create User</button>
                <button className="btn ghost" style={{marginLeft:8}} onClick={handleReset}>Reset Demo</button>
              </div>
            </div>

            <table className="table mt">
              <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.username}</td>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td><button className="btn ghost" onClick={()=>handleDeleteUser(u.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="col card">
            <h3>Suppliers</h3>
            <table className="table">
              <thead><tr><th>ID</th><th>Name</th><th>Contact</th></tr></thead>
              <tbody>
                {suppliers.map(s => (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.name}</td>
                    <td className="small">{s.contact} • {s.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";

function App() {
  const [userData, setUserData] = useState({});
  const [dataList, setDataList] = useState([]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!userData.id) {
      setDataList([...dataList, { ...userData, id: Date.now() }]);
    } else {
      setDataList(
        dataList.map((u) => (u.id === userData.id ? userData : u))
      );
    }
    setUserData({});
  }

  function handleUserInput(e) {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  }

  function handleDelete(id) {
    setDataList(dataList.filter((u) => u.id !== id));
  }

  function handleEdit(id) {
    setUserData(dataList.find((u) => u.id === id));
  }

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            UserPanel
          </a>
          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#menu"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div id="menu" className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link active">Dashboard</a></li>
              <li className="nav-item"><a className="nav-link">Users</a></li>
              <li className="nav-item"><a className="nav-link">Settings</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="hero-section text-white text-center py-5">
        <div className="container">
          <h1 className="fw-bold display-6">User Management System</h1>
          <p className="opacity-75">
            Manage users dynamically with modern UI
          </p>

          <div className="row mt-4">
            <div className="col-md-4">
              <div className="stat-box">
                <h3>{dataList.length}</h3>
                <p>Total Users</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-box">
                <h3>Admin</h3>
                <p>Role</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-box">
                <h3>Active</h3>
                <p>Status</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN ================= */}
      <div className="container my-5">
        <div className="row g-4">

          {/* FORM */}
          <div className="col-lg-4">
            <div className="card dashboard-card">
              <div className="card-body">
                <h4 className="fw-bold mb-3 text-center">
                  {userData.id ? "Edit User" : "Add User"}
                </h4>

                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Username"
                    name="username"
                    value={userData.username || ""}
                    onChange={handleUserInput}
                    required
                  />
                  <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    name="email"
                    value={userData.email || ""}
                    onChange={handleUserInput}
                    required
                  />
                  <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    name="password"
                    value={userData.password || ""}
                    onChange={handleUserInput}
                    required
                  />

                  <button className="btn btn-primary w-100 fw-bold">
                    {userData.id ? "Update User" : "Add User"}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* TABLE */}
          <div className="col-lg-8">
            <div className="card dashboard-card">
              <div className="card-body">
                <h4 className="fw-bold mb-3">User List</h4>

                {dataList.length === 0 ? (
                  <p className="text-muted text-center mt-4">
                    No users added yet
                  </p>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle">
                      <thead className="table-dark">
                        <tr>
                          <th>#</th>
                          <th>User</th>
                          <th>Email</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dataList.map((user, index) => (
                          <tr key={user.id}>
                            <td>{index + 1}</td>
                            <td>
                              <span className="badge bg-primary">
                                {user.username}
                              </span>
                            </td>
                            <td>{user.email}</td>
                            <td>
                              <button
                                className="btn btn-sm btn-warning me-2"
                                onClick={() => handleEdit(user.id)}
                              >
                                Edit
                              </button>
                              <button
                                className="btn btn-sm btn-danger"
                                onClick={() => handleDelete(user.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <footer className="footer bg-dark text-white pt-5">
        <div className="container">
          <div className="row">

            <div className="col-md-4">
              <h5 className="fw-bold">UserPanel</h5>
              <p className="opacity-75">
                A modern user management dashboard built with React & Bootstrap.
              </p>
            </div>

            <div className="col-md-2">
              <h6>Company</h6>
              <ul className="list-unstyled">
                <li>About</li>
                <li>Careers</li>
                <li>Blog</li>
              </ul>
            </div>

            <div className="col-md-2">
              <h6>Support</h6>
              <ul className="list-unstyled">
                <li>Help Center</li>
                <li>Privacy</li>
                <li>Terms</li>
              </ul>
            </div>

            <div className="col-md-4">
              <h6>Subscribe</h6>
              <input
                type="email"
                className="form-control mb-2"
                placeholder="Email address"
              />
              <button className="btn btn-primary w-100">
                Subscribe
              </button>
            </div>

          </div>

          <hr className="mt-4" />
          <p className="text-center opacity-75 mb-0">
            © 2025 UserPanel. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;

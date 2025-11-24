import React from "react";

const Navbar = ({ setSearch }) => {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul
              className="navbar-nav mx-auto fw-bold fs-3"
              style={{ gap: "10px" }}
            >
              <li className="nav-item">
                <button className="nav-link btn" onClick={() => setSearch("mountains")}>
                  Mountains
                </button>
              </li>

              <li className="nav-item">
                <button className="nav-link btn" onClick={() => setSearch("technology")}>
                  Technology
                </button>
              </li>

              <li className="nav-item">
                <button className="nav-link btn" onClick={() => setSearch("desert")}>
                  Desert
                </button>
              </li>

              <li className="nav-item">
                <button className="nav-link btn" onClick={() => setSearch("fashion")}>
                  Fashion
                </button>
              </li>

              <li className="nav-item">
                <button className="nav-link btn" onClick={() => setSearch("city")}>
                  City
                </button>
              </li>

              <li className="nav-item">
                <button className="nav-link btn" onClick={() => setSearch("nature")}>
                  Nature
                </button>
              </li>
            </ul>
          </div>

        </div>
      </nav>

      {/* SEARCH BAR */}
      <div className="container my-4">
        <div className="d-flex justify-content-center">
          <input
            type="text"
            className="form-control w-100"
            placeholder="Search...."
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="bg-danger mx-4 rounded px-4 text-white">
            Search
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;

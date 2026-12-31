import truckIllustration from "./assets/truck-illustration.png";
import { useState, useEffect } from "react";
import axios from "axios";

import {
  Truck,
  Package,
  House,
  Plus,
  Search,
  CircleCheck,
  List,
  MapPin,
  Clock,
  RefreshCw
} from "lucide-react";

import "./App.css";

// Backend API URL for local and production environments
const API_URL = import.meta.env.DEV
  ? "http://127.0.0.1:8000/api/shipments"
  : "/api/shipments";

// Available shipment statuses
const STATUSES = [
  "In Transit",
  "Out for Delivery",
  "Delivered"
];

function App() {

  // Step 1: State Management
  const [shipments, setShipments] = useState([]);

  const [form, setForm] = useState({
    tracking_number: "",
    status: "In Transit",
    location: "",
    eta: ""
  });

  const [searchNumber, setSearchNumber] = useState("");
  const [trackedShipment, setTrackedShipment] = useState(null);
  const [updatedStatuses, setUpdatedStatuses] = useState({});
  const [message, setMessage] = useState("");
  const [searchError, setSearchError] = useState("");
  const [activeMenu, setActiveMenu] = useState("dashboard");


  // Step 2: Fetch all shipments
  const fetchShipments = async () => {
    try {
      const response = await axios.get(API_URL);
      setShipments(response.data);
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to backend.");
    }
  };


  // Step 3: Load shipments when page opens
  useEffect(() => {
    fetchShipments();
  }, []);


  // Step 4: Dynamic dashboard counts
  const totalShipments = shipments.length;

  const inTransit = shipments.filter(
    (shipment) => shipment.status === "In Transit"
  ).length;

  const outForDelivery = shipments.filter(
    (shipment) => shipment.status === "Out for Delivery"
  ).length;

  const delivered = shipments.filter(
    (shipment) => shipment.status === "Delivered"
  ).length;


  // Step 5: Handle form input
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }));
  };


  // Step 6: Add new shipment
  const addShipment = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const newShipment = {
        ...form,
        tracking_number: form.tracking_number.trim().toUpperCase(),
        location: form.location.trim(),
        eta: form.eta.trim()
      };

      if (
        !newShipment.tracking_number ||
        !newShipment.location ||
        !newShipment.eta
      ) {
        setMessage("Please fill all fields.");
        return;
      }

      await axios.post(API_URL, newShipment);

      setMessage("Shipment added successfully!");

      setForm({
        tracking_number: "",
        status: "In Transit",
        location: "",
        eta: ""
      });

      await fetchShipments();

    } catch (error) {
      setMessage(
        error.response?.status === 409
          ? "Tracking number already exists."
          : "Failed to add shipment."
      );
    }
  };


  // Step 7: Track shipment
  const trackShipment = async (event) => {
    event.preventDefault();

    setSearchError("");
    setTrackedShipment(null);

    const trackingNumber = searchNumber.trim().toUpperCase();

    if (!trackingNumber) {
      setSearchError("Please enter a tracking number.");
      return;
    }

    try {
      const response = await axios.get(
        `${API_URL}/${encodeURIComponent(trackingNumber)}`
      );

      setTrackedShipment(response.data);

    } catch (error) {
      setSearchError(
        error.response?.status === 404
          ? "Shipment not found."
          : "Unable to connect to backend."
      );
    }
  };


  // Step 8: Update shipment status
  const updateStatus = async (shipment) => {

    const newStatus =
      updatedStatuses[shipment.id] || shipment.status;

    try {
      const response = await axios.put(
        `${API_URL}/${encodeURIComponent(shipment.tracking_number)}`,
        {
          status: newStatus
        }
      );

      setMessage("Shipment status updated successfully!");

      // Update tracked shipment result
      setTrackedShipment((previous) =>
        previous?.tracking_number === shipment.tracking_number
          ? response.data
          : previous
      );

      // Refresh table and dashboard counts
      await fetchShipments();

    } catch (error) {
      console.error(error);
      setMessage("Failed to update shipment status.");
    }
  };


  // Step 9: Status CSS class
  const getStatusClass = (status) => {
    return status.toLowerCase().replaceAll(" ", "-");
  };


  // Step 10: Sidebar navigation
  const navigateTo = (section) => {
    setActiveMenu(section);

    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };


  // Step 11: Dashboard UI
  return (
    <div className="app-container">

      {/* Header */}
      <header className="header">

        <Truck size={42} />

        <div>
          <h2>Shipment Tracker</h2>
          <p>Logistics Management</p>
        </div>

      </header>


      {/* Sidebar */}
      <aside className="sidebar">

        <nav className="sidebar-menu">

          <button
            className={activeMenu === "dashboard" ? "active" : ""}
            onClick={() => navigateTo("dashboard")}
          >
            <House size={23} />
            Dashboard
          </button>

          <button
            className={activeMenu === "add-shipment" ? "active" : ""}
            onClick={() => navigateTo("add-shipment")}
          >
            <Plus size={23} />
            Add Shipment
          </button>

          <button
            className={activeMenu === "all-shipments" ? "active" : ""}
            onClick={() => navigateTo("all-shipments")}
          >
            <Package size={23} />
            All Shipments
          </button>

          <button
            className={activeMenu === "track-shipment" ? "active" : ""}
            onClick={() => navigateTo("track-shipment")}
          >
            <Search size={23} />
            Track Shipment
          </button>

        </nav>

        <div className="sidebar-decoration">
          <img
             src={truckIllustration}
             alt="Logistics Delivery Truck"
             className="sidebar-truck"
          />
        </div>

      </aside>


      {/* Main Content */}
      <main className="main-content" id="dashboard">

        {/* Dashboard Heading */}
        <div className="dashboard-heading">

          <div className="heading-icon">
            <Package size={42} />
          </div>

          <div>
            <h1>Shipment Tracking System</h1>

            <p>
              Add shipments, track their status, and update
              delivery information in real time.
            </p>
          </div>

        </div>


        {/* Dashboard Cards */}
        <div className="stats-container">

          <div className="stat-card total-card">
            <div className="stat-icon">
              <Package size={38} />
            </div>

            <div>
              <h3>Total Shipments</h3>
              <h2>{totalShipments}</h2>
            </div>
          </div>


          <div className="stat-card transit-card">
            <div className="stat-icon">
              <Truck size={38} />
            </div>

            <div>
              <h3>In Transit</h3>
              <h2>{inTransit}</h2>
            </div>
          </div>


          <div className="stat-card delivery-card">
            <div className="stat-icon">
              <Truck size={38} />
            </div>

            <div>
              <h3>Out for Delivery</h3>
              <h2>{outForDelivery}</h2>
            </div>
          </div>


          <div className="stat-card delivered-card">
            <div className="stat-icon">
              <CircleCheck size={38} />
            </div>

            <div>
              <h3>Delivered</h3>
              <h2>{delivered}</h2>
            </div>
          </div>

        </div>


        {/* Success and Error Messages */}
        {message && (
          <div className="message">
            {message}
          </div>
        )}


        {/* Add and Track Shipment Section */}
        <div className="forms-container">

          {/* Add Shipment Form */}
          <section className="panel" id="add-shipment">

            <h2 className="panel-title">
              <Plus />
              Add New Shipment
            </h2>

            <form onSubmit={addShipment}>

              <div className="form-group">

                <label>
                  Tracking Number <span>*</span>
                </label>

                <input
                  type="text"
                  name="tracking_number"
                  placeholder="e.g. TRK12345678"
                  value={form.tracking_number}
                  onChange={handleChange}
                  maxLength={50}
                  required
                />

              </div>


              <div className="form-row">

                <div className="form-group">

                  <label>
                    Status <span>*</span>
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                  >
                    {STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                </div>


                <div className="form-group">

                  <label>
                    Location <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. Bangalore"
                    value={form.location}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />

                </div>

              </div>


              <div className="form-group">

                <label>
                  ETA (Estimated Time of Arrival) <span>*</span>
                </label>

                <input
                  type="text"
                  name="eta"
                  placeholder="e.g. 2 hours, Next day"
                  value={form.eta}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />

              </div>


              <button type="submit" className="primary-btn add-btn">
                <Plus size={22} />
                Add Shipment
              </button>

            </form>

          </section>


          {/* Track Shipment */}
          <section className="panel" id="track-shipment">

            <h2 className="panel-title">
              <Search />
              Track Shipment
            </h2>

            <form
              className="search-form"
              onSubmit={trackShipment}
            >

              <input
                type="text"
                placeholder="Enter tracking number"
                value={searchNumber}
                onChange={(event) =>
                  setSearchNumber(event.target.value)
                }
                required
              />

              <button type="submit" className="primary-btn">
                <Search size={19} />
                Search
              </button>

            </form>


            {searchError && (
              <div className="error-message">
                {searchError}
              </div>
            )}


            {trackedShipment && (

              <div className="tracking-result">

                <div className="tracking-header">

                  <Truck size={32} />

                  <h3>
                    {trackedShipment.tracking_number}
                  </h3>

                  <span
                    className={`status-badge ${getStatusClass(
                      trackedShipment.status
                    )}`}
                  >
                    {trackedShipment.status}
                  </span>

                </div>


                <div className="tracking-details">

                  <div>
                    <MapPin size={20} />
                    Location: {trackedShipment.location}
                  </div>

                  <div>
                    <Clock size={20} />
                    ETA: {trackedShipment.eta}
                  </div>

                </div>

              </div>

            )}

          </section>

        </div>


        {/* All Shipments Table */}
        <section className="panel table-panel" id="all-shipments">

          <h2 className="panel-title">
            <List />
            All Shipments
          </h2>

          <div className="table-container">

            <table>

              <thead>
                <tr>
                  <th>#</th>
                  <th>Tracking Number</th>
                  <th>Status</th>
                  <th>Location</th>
                  <th>ETA</th>
                  <th>Update Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {shipments.length === 0 ? (

                  <tr>
                    <td colSpan="7" className="empty-table">
                      No shipments found.
                    </td>
                  </tr>

                ) : (

                  shipments.map((shipment, index) => (

                    <tr key={shipment.id}>

                      <td>{index + 1}</td>

                      <td className="tracking-number">
                        {shipment.tracking_number}
                      </td>

                      <td>
                        <span
                          className={`status-badge ${getStatusClass(
                            shipment.status
                          )}`}
                        >
                          {shipment.status === "Delivered"
                            ? <CircleCheck size={16} />
                            : <Truck size={16} />
                          }

                          {shipment.status}
                        </span>
                      </td>

                      <td>
                        <div className="table-info">
                          <MapPin size={18} />
                          {shipment.location}
                        </div>
                      </td>

                      <td>
                        <div className="table-info">
                          <Clock size={18} />
                          {shipment.eta}
                        </div>
                      </td>

                      <td>

                        <select
                          value={
                            updatedStatuses[shipment.id] ||
                            shipment.status
                          }
                          onChange={(event) =>
                            setUpdatedStatuses((previous) => ({
                              ...previous,
                              [shipment.id]: event.target.value
                            }))
                          }
                        >
                          {STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>

                      </td>

                      <td>

                        <button
                          className="primary-btn update-btn"
                          onClick={() => updateStatus(shipment)}
                        >
                          <RefreshCw size={17} />
                          Update
                        </button>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;
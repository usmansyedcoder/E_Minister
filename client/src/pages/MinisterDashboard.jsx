import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { toast } from "react-toastify";

const MinisterDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("complaints");
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");

        if (!token) {
          setError("No authentication token found");
          setLoading(false);
          return;
        }

        // Fetch complaints
        const complaintsRes = await axios.get(`${API_URL}/api/complaints`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Fetch suggestions
        const suggestionsRes = await axios.get(`${API_URL}/api/suggestions`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setComplaints(complaintsRes.data?.data || []);
        setSuggestions(suggestionsRes.data?.data || []);
        setError(null);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError(err.response?.data?.message || "Failed to fetch data");
        setComplaints([]);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [API_URL]);

  // ✅ Calculate combined stats
  const pendingComplaints = complaints.filter(
    (c) => c.status === "pending",
  ).length;
  const pendingSuggestions = suggestions.filter(
    (s) => s.status === "pending",
  ).length;
  const totalPending = pendingComplaints + pendingSuggestions;

  const approvedComplaints = complaints.filter(
    (c) => c.status === "approved",
  ).length;
  const approvedSuggestions = suggestions.filter(
    (s) => s.status === "approved",
  ).length;
  const totalApproved = approvedComplaints + approvedSuggestions;

  const rejectedComplaints = complaints.filter(
    (c) => c.status === "rejected",
  ).length;
  const rejectedSuggestions = suggestions.filter(
    (s) => s.status === "rejected",
  ).length;
  const totalRejected = rejectedComplaints + rejectedSuggestions;

  // ✅ NEW: Calculate resolved stats
  const resolvedComplaints = complaints.filter(
    (c) => c.status === "resolved",
  ).length;
  const resolvedSuggestions = suggestions.filter(
    (s) => s.status === "resolved",
  ).length;
  const totalResolved = resolvedComplaints + resolvedSuggestions;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "#f39c12";
      case "approved":
        return "#27ae60";
      case "rejected":
        return "#e74c3c";
      case "resolved":
        return "#2ecc71";
      case "in-progress":
        return "#3498db";
      case "under-review":
        return "#8e44ad";
      case "implemented":
        return "#2ecc71";
      default:
        return "#95a5a6";
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: "#f39c12",
      approved: "#27ae60",
      rejected: "#e74c3c",
      resolved: "#2ecc71",
      "in-progress": "#3498db",
      "under-review": "#8e44ad",
      implemented: "#2ecc71",
    };
    return {
      background: colors[status?.toLowerCase()] || "#95a5a6",
      color: "white",
      padding: "4px 12px",
      borderRadius: "12px",
      fontSize: "12px",
      fontWeight: "600",
      textTransform: "capitalize",
    };
  };

  const handleItemClick = (id, type) => {
    if (type === "complaint") {
      navigate(`/complaint/${id}`);
    } else {
      navigate(`/suggestion/${id}`);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <div style={{ fontSize: "24px", color: "#01411C" }}>
          Loading dashboard...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "50px", color: "red" }}>
        <p>Error: {error}</p>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: "10px 20px",
            background: "#01411C",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #01411C 0%, #1a6b3a 50%, #01411C 100%)",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        {/* Header */}
        <div
          style={{
            background: "rgba(255,255,255,0.1)",
            borderRadius: "16px",
            padding: "30px",
            marginBottom: "30px",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.2)",
            textAlign: "center", // ✅ Added this to center all text
          }}
        >
          <h1 style={{ color: "white", marginBottom: "5px" }}>
            Minister Dashboard
          </h1>
          <p style={{ color: "rgba(255,255,255,0.8)" }}>
            Welcome, <strong>{user?.name || "Minister"}!</strong> Manage
            complaints and suggestions from the citizens of KP.
          </p>

          {/* ✅ Full-width buttons container */}
          <div
            style={{
              display: "flex",
              gap: "15px",
              marginTop: "15px",
              flexWrap: "wrap",
              width: "100%",
            }}
          >
            <button
              onClick={() => setActiveTab("complaints")}
              style={{
                padding: "10px 25px",
                flex: "1",
                minWidth: "200px",
                background:
                  activeTab === "complaints"
                    ? "#F9A826"
                    : "rgba(255,255,255,0.1)",
                color: activeTab === "complaints" ? "#01411C" : "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.3s ease",
                fontSize: "16px",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                if (activeTab !== "complaints") {
                  e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== "complaints") {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                }
              }}
            >
              View Complaints ({complaints.length})
            </button>
            <button
              onClick={() => setActiveTab("suggestions")}
              style={{
                padding: "10px 25px",
                flex: "1",
                minWidth: "200px",
                background:
                  activeTab === "suggestions"
                    ? "#F9A826"
                    : "rgba(255,255,255,0.1)",
                color: activeTab === "suggestions" ? "#01411C" : "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.3s ease",
                fontSize: "16px",
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                if (activeTab !== "suggestions") {
                  e.currentTarget.style.background = "rgba(255,255,255,0.2)";
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== "suggestions") {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                }
              }}
            >
              View Suggestions ({suggestions.length})
            </button>
          </div>
        </div>

        {/* Stats Cards - ✅ Added Resolved */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ color: "#01411C", fontSize: "14px" }}>Complaints</h3>
            <p
              style={{ fontSize: "32px", fontWeight: "bold", color: "#01411C" }}
            >
              {complaints.length}
            </p>
          </div>
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ color: "#01411C", fontSize: "14px" }}>Suggestions</h3>
            <p
              style={{ fontSize: "32px", fontWeight: "bold", color: "#01411C" }}
            >
              {suggestions.length}
            </p>
          </div>
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              border: "2px solid #f39c12",
            }}
          >
            <h3 style={{ color: "#01411C", fontSize: "14px" }}>Pending</h3>
            <p
              style={{ fontSize: "32px", fontWeight: "bold", color: "#f39c12" }}
            >
              {totalPending}
            </p>
            <div style={{ fontSize: "11px", color: "#888", marginTop: "5px" }}>
              {pendingComplaints} C • {pendingSuggestions} S
            </div>
          </div>
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              border: "2px solid #27ae60",
            }}
          >
            <h3 style={{ color: "#01411C", fontSize: "14px" }}>Approved</h3>
            <p
              style={{ fontSize: "32px", fontWeight: "bold", color: "#27ae60" }}
            >
              {totalApproved}
            </p>
            <div style={{ fontSize: "11px", color: "#888", marginTop: "5px" }}>
              {approvedComplaints} C • {approvedSuggestions} S
            </div>
          </div>
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              border: "2px solid #e74c3c",
            }}
          >
            <h3 style={{ color: "#01411C", fontSize: "14px" }}>Rejected</h3>
            <p
              style={{ fontSize: "32px", fontWeight: "bold", color: "#e74c3c" }}
            >
              {totalRejected}
            </p>
            <div style={{ fontSize: "11px", color: "#888", marginTop: "5px" }}>
              {rejectedComplaints} C • {rejectedSuggestions} S
            </div>
          </div>
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              border: "2px solid #2ecc71",
            }}
          >
            <h3 style={{ color: "#01411C", fontSize: "14px" }}>Resolved</h3>
            <p
              style={{ fontSize: "32px", fontWeight: "bold", color: "#2ecc71" }}
            >
              {totalResolved}
            </p>
            <div style={{ fontSize: "11px", color: "#888", marginTop: "5px" }}>
              {resolvedComplaints} C • {resolvedSuggestions} S
            </div>
          </div>
        </div>

        {/* Content */}
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "30px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
          }}
        >
          {activeTab === "complaints" ? (
            <>
              <h2
                style={{
                  color: "#01411C",
                  marginBottom: "20px",
                  borderBottom: "2px solid #F9A826",
                  paddingBottom: "10px",
                  textalign: "center", // ✅ Center the heading
                }}
              >
                Complaints
              </h2>
              {complaints.length === 0 ? (
                <p
                  style={{
                    textAlign: "center",
                    color: "#888",
                    padding: "40px 0",
                  }}
                >
                  No complaints found
                </p>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "14px",
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          background: "#f8f9fa",
                          borderBottom: "2px solid #01411C",
                        }}
                      >
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          #
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Tracking ID
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Name
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          District
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Category
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Subject
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Status
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {complaints.map((complaint, index) => (
                        <tr
                          key={complaint._id}
                          style={{
                            borderBottom: "1px solid #eee",
                            cursor: "pointer",
                            transition: "background 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#f0f7f0";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                          }}
                          onClick={() =>
                            handleItemClick(complaint._id, "complaint")
                          }
                        >
                          <td style={{ padding: "12px" }}>{index + 1}</td>
                          <td style={{ padding: "12px" }}>
                            <span
                              style={{
                                fontFamily: "monospace",
                                fontSize: "11px",
                                background: "#f0f0f0",
                                padding: "2px 6px",
                                borderRadius: "4px",
                              }}
                            >
                              {complaint.trackingId}
                            </span>
                          </td>
                          <td style={{ padding: "12px", fontWeight: "500" }}>
                            {complaint.citizenName}
                          </td>
                          <td style={{ padding: "12px" }}>
                            {complaint.district}
                          </td>
                          <td style={{ padding: "12px" }}>
                            {complaint.category}
                          </td>
                          <td style={{ padding: "12px" }}>
                            {complaint.subject}
                          </td>
                          <td style={{ padding: "12px" }}>
                            <span style={getStatusBadge(complaint.status)}>
                              {complaint.status}
                            </span>
                          </td>
                          <td style={{ padding: "12px" }}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleItemClick(complaint._id, "complaint");
                              }}
                              style={{
                                padding: "6px 15px",
                                background: "#F9A826",
                                color: "#01411C",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontSize: "12px",
                                transition: "all 0.3s ease",
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = "scale(1.05)";
                                e.target.style.boxShadow =
                                  "0 2px 10px rgba(249,168,38,0.4)";
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = "scale(1)";
                                e.target.style.boxShadow = "none";
                              }}
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          ) : (
            <>
              <h2
                style={{
                  color: "#01411C",
                  marginBottom: "20px",
                  borderBottom: "2px solid #F9A826",
                  paddingBottom: "10px",
                }}
              >
                Suggestions
              </h2>
              {suggestions.length === 0 ? (
                <p
                  style={{
                    textAlign: "center",
                    color: "#888",
                    padding: "40px 0",
                  }}
                >
                  No suggestions found
                </p>
              ) : (
                <div style={{ overflowX: "auto" }}>
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "14px",
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          background: "#f8f9fa",
                          borderBottom: "2px solid #01411C",
                        }}
                      >
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          #
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Tracking ID
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Name
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          District
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Category
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Subject
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Status
                        </th>
                        <th style={{ padding: "12px", textAlign: "left" }}>
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {suggestions.map((suggestion, index) => (
                        <tr
                          key={suggestion._id}
                          style={{
                            borderBottom: "1px solid #eee",
                            cursor: "pointer",
                            transition: "background 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#f0f7f0";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                          }}
                          onClick={() =>
                            handleItemClick(suggestion._id, "suggestion")
                          }
                        >
                          <td style={{ padding: "12px" }}>{index + 1}</td>
                          <td style={{ padding: "12px" }}>
                            <span
                              style={{
                                fontFamily: "monospace",
                                fontSize: "11px",
                                background: "#f0f0f0",
                                padding: "2px 6px",
                                borderRadius: "4px",
                              }}
                            >
                              {suggestion.trackingId}
                            </span>
                          </td>
                          <td style={{ padding: "12px", fontWeight: "500" }}>
                            {suggestion.citizenName}
                          </td>
                          <td style={{ padding: "12px" }}>
                            {suggestion.district}
                          </td>
                          <td style={{ padding: "12px" }}>
                            {suggestion.category}
                          </td>
                          <td style={{ padding: "12px" }}>
                            {suggestion.subject}
                          </td>
                          <td style={{ padding: "12px" }}>
                            <span style={getStatusBadge(suggestion.status)}>
                              {suggestion.status}
                            </span>
                          </td>
                          <td style={{ padding: "12px" }}>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleItemClick(suggestion._id, "suggestion");
                              }}
                              style={{
                                padding: "6px 15px",
                                background: "#F9A826",
                                color: "#01411C",
                                border: "none",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontWeight: "600",
                                fontSize: "12px",
                                transition: "all 0.3s ease",
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = "scale(1.05)";
                                e.target.style.boxShadow =
                                  "0 2px 10px rgba(249,168,38,0.4)";
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = "scale(1)";
                                e.target.style.boxShadow = "none";
                              }}
                            >
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MinisterDashboard;

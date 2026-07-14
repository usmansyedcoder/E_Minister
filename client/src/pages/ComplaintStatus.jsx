import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const ComplaintStatus = () => {
  const [searchParams] = useSearchParams();
  const initialTracking = searchParams.get("tracking") || "";

  const [trackingId, setTrackingId] = useState(initialTracking);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [type, setType] = useState(null); // 'complaint' or 'suggestion'

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  // Auto-search if tracking ID is provided in URL
  useEffect(() => {
    if (initialTracking) {
      const timer = setTimeout(() => {
        handleSearch(new Event("submit"));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, []);

  // ✅ Copy function
  const copyTrackingId = (text) => {
    if (!text) {
      toast.warning("No tracking ID to copy");
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          toast.success("Tracking ID copied to clipboard!");
        })
        .catch((err) => {
          console.error("Failed to copy:", err);
          fallbackCopy(text);
        });
    } else {
      fallbackCopy(text);
    }
  };

  // ✅ Fallback copy method
  const fallbackCopy = (text) => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      toast.success("Tracking ID copied to clipboard!");
    } catch (err) {
      console.error("Fallback copy failed:", err);
      toast.error("Failed to copy. Please select and copy manually.");
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!trackingId.trim()) {
      toast.warning("Please enter a tracking ID");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);
      setType(null);

      // Try complaints first - using /tracking/ (matches your server route)
      try {
        const response = await axios.get(
          `${API_URL}/api/complaints/tracking/${trackingId.trim()}`,
        );
        setResult(response.data.data);
        setType("complaint");
        toast.success("Complaint found!");
        setLoading(false);
        return;
      } catch (complaintErr) {
        // If complaint not found, try suggestions
        if (complaintErr.response?.status === 404) {
          try {
            const response = await axios.get(
              `${API_URL}/api/suggestions/tracking/${trackingId.trim()}`,
            );
            setResult(response.data.data);
            setType("suggestion");
            toast.success("Suggestion found!");
            setLoading(false);
            return;
          } catch (suggestionErr) {
            if (suggestionErr.response?.status === 404) {
              setError(
                "No complaint or suggestion found with this tracking ID",
              );
              toast.error("Tracking ID not found");
            } else {
              setError("Error fetching status. Please try again.");
              toast.error("Error fetching status");
            }
          }
        } else {
          setError("Error fetching status. Please try again.");
          toast.error("Error fetching status");
        }
      }
    } catch (err) {
      console.error("Error:", err);
      setError("An unexpected error occurred");
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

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

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "⏳";
      case "approved":
        return "✅";
      case "rejected":
        return "❌";
      case "resolved":
        return "🎉";
      default:
        return "📋";
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTypeIcon = () => {
    if (type === "complaint") return "📋";
    if (type === "suggestion") return "💡";
    return "🔍";
  };

  const getTypeLabel = () => {
    if (type === "complaint") return "Complaint";
    if (type === "suggestion") return "Suggestion";
    return "Item";
  };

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
          maxWidth: "800px",
          margin: "0 auto",
        }}
      >
        {/* Back Button */}
        <Link
          to="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "white",
            textDecoration: "none",
            marginBottom: "20px",
            padding: "8px 16px",
            background: "rgba(255,255,255,0.1)",
            borderRadius: "8px",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.2)";
            e.currentTarget.style.transform = "translateX(-5px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.1)";
            e.currentTarget.style.transform = "translateX(0)";
          }}
        >
          ← Back to Home
        </Link>

        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "40px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <span
              style={{
                fontSize: "48px",
                display: "block",
                marginBottom: "10px",
              }}
            >
              🔍
            </span>
            <h1
              style={{
                color: "#01411C",
                fontSize: "28px",
                marginBottom: "10px",
              }}
            >
              Check Status
            </h1>
            <p
              style={{
                color: "#666",
                marginBottom: "0",
              }}
            >
              Enter your tracking ID to check the status of your complaint or
              suggestion
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "30px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="text"
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="Enter Tracking ID (e.g., CMP-XXXXXXXX-XXXX or SUG-XXXXXXXX-XXXX)"
              style={{
                flex: "1",
                padding: "12px 18px",
                border: "2px solid #e0e0e0",
                borderRadius: "8px",
                fontSize: "14px",
                minWidth: "200px",
                outline: "none",
                transition: "border-color 0.3s ease",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#F9A826";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#e0e0e0";
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: "12px 30px",
                background: "linear-gradient(135deg, #F9A826, #f5a623)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = "scale(1.02)";
                  e.target.style.boxShadow = "0 4px 15px rgba(249,168,38,0.4)";
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = "none";
              }}
            >
              {loading ? "Searching..." : "Check Status"}
            </button>
          </form>

          {error && (
            <div
              style={{
                background: "#fde8e8",
                color: "#c0392b",
                padding: "15px",
                borderRadius: "8px",
                marginBottom: "20px",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          {result && (
            <div
              style={{
                background: "#f8f9fa",
                borderRadius: "12px",
                padding: "25px",
                border: "2px solid #01411C",
                animation: "fadeInUp 0.5s ease-out",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span style={{ fontSize: "24px" }}>{getTypeIcon()}</span>
                  <h3 style={{ color: "#01411C", margin: 0 }}>
                    {getTypeLabel()} Details
                  </h3>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      background: "#e8f5e9",
                      color: "#01411C",
                      padding: "4px 12px",
                      borderRadius: "12px",
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    {result.trackingId}
                  </span>
                  <button
                    onClick={() => copyTrackingId(result.trackingId)}
                    style={{
                      padding: "4px 12px",
                      fontSize: "12px",
                      background: "#f0f0f0",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#e0e0e0";
                      e.currentTarget.style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "#f0f0f0";
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  >
                    📋 Copy
                  </button>
                </div>
              </div>

              {/* Status Banner */}
              <div
                style={{
                  background: getStatusBadge(result.status).background,
                  color: "white",
                  padding: "12px 20px",
                  borderRadius: "8px",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <span style={{ fontSize: "20px" }}>
                  {getStatusIcon(result.status)}
                </span>
                <span
                  style={{ fontWeight: "600", textTransform: "capitalize" }}
                >
                  Status: {result.status}
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "15px",
                }}
              >
                <div>
                  <strong>Citizen Name:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {result.citizenName}
                  </p>
                </div>
                <div>
                  <strong>Email:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {result.email}
                  </p>
                </div>
                <div>
                  <strong>Phone:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {result.phone}
                  </p>
                </div>
                <div>
                  <strong>District:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {result.district}
                  </p>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <strong>Subject:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {result.subject}
                  </p>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <strong>Description:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {result.description}
                  </p>
                </div>
                <div>
                  <strong>Category:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {result.category}
                  </p>
                </div>
                <div>
                  <strong>Type:</strong>
                  <p
                    style={{
                      margin: "5px 0",
                      color: "#333",
                      textTransform: "capitalize",
                    }}
                  >
                    {type}
                  </p>
                </div>
                <div>
                  <strong>Submitted:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {formatDate(result.createdAt)}
                  </p>
                </div>
                <div>
                  <strong>Last Updated:</strong>
                  <p style={{ margin: "5px 0", color: "#333" }}>
                    {formatDate(result.updatedAt)}
                  </p>
                </div>
                {result.resolvedDate && (
                  <div>
                    <strong>Resolved:</strong>
                    <p style={{ margin: "5px 0", color: "#333" }}>
                      {formatDate(result.resolvedDate)}
                    </p>
                  </div>
                )}
                {result.ministerRemarks && (
                  <div style={{ gridColumn: "1 / -1" }}>
                    <strong>Minister Remarks:</strong>
                    <p
                      style={{
                        margin: "5px 0",
                        background: "#fff3cd",
                        padding: "10px",
                        borderRadius: "4px",
                        color: "#333",
                      }}
                    >
                      {result.ministerRemarks}
                    </p>
                  </div>
                )}
              </div>

              {/* Footer note */}
              <div
                style={{
                  marginTop: "20px",
                  paddingTop: "20px",
                  borderTop: "1px solid #e0e0e0",
                  textAlign: "center",
                  color: "#666",
                  fontSize: "13px",
                }}
              >
                <span>
                  {type === "complaint" ? "📋" : "💡"} This is a {type}.
                  {result.status === "pending" &&
                    " Please wait for the minister's review."}
                  {result.status === "approved" &&
                    " Your submission has been approved."}
                  {result.status === "rejected" &&
                    " Your submission has been reviewed and rejected."}
                  {result.status === "resolved" &&
                    " Your submission has been resolved."}
                </span>
              </div>
            </div>
          )}

          {/* Info box */}
          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              background: "#f0f7f0",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>
              💡 You will receive a tracking number after submitting a complaint
              or suggestion.
              <br />
              <span style={{ fontSize: "12px" }}>
                Tracking IDs start with <strong>CMP</strong> for complaints or{" "}
                <strong>SUG</strong> for suggestions.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Animation CSS */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ComplaintStatus;

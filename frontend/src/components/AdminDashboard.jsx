import { useEffect, useState } from "react";
import { Toast } from "./Toast";
import { Modal } from "./Modal";
import { StatisticsCard } from "./StatisticsCard";
import { apiUrl } from "../config/api";

function toCsvValue(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

export default function AdminDashboard() {
  const [volunteers, setVolunteers] = useState([]);
  const [filteredVolunteers, setFilteredVolunteers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const fetchVolunteers = async () => {
    setLoading(true);

    try {
      const response = await fetch(apiUrl("/api/volunteers"));
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch volunteers");
      }

      setVolunteers(data);
      applyFiltersAndSort(data);
    } catch (error) {
      setToast({ message: error.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const applyFiltersAndSort = (data) => {
    let filtered = [...data];

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (v) =>
          v.name.toLowerCase().includes(query) ||
          v.email.toLowerCase().includes(query) ||
          v.phone.includes(query) ||
          v.skills.toLowerCase().includes(query)
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((v) => v.status === statusFilter);
    }

    // Apply experience filter
    if (experienceFilter !== "all") {
      filtered = filtered.filter((v) => v.experience === experienceFilter);
    }

    // Apply sorting
    if (sortBy === "recent") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === "oldest") {
      filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    setFilteredVolunteers(filtered);
    setCurrentPage(1);
  };

  useEffect(() => {
    applyFiltersAndSort(volunteers);
  }, [searchQuery, statusFilter, experienceFilter, sortBy, volunteers]);

  const approveVolunteer = async (id) => {
    try {
      const response = await fetch(
        apiUrl(`/api/volunteers/${id}/approve`),
        { method: "PUT", headers: { "Content-Type": "application/json" } }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setVolunteers((current) =>
        current.map((v) => (v._id === id ? { ...v, status: "approved", approvalDate: new Date() } : v))
      );
      setToast({ message: "Volunteer approved successfully!", type: "success" });
    } catch (error) {
      setToast({ message: error.message, type: "error" });
    }
  };

  const rejectVolunteer = async (id, reason = "") => {
    try {
      const response = await fetch(
        apiUrl(`/api/volunteers/${id}/reject`),
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setVolunteers((current) =>
        current.map((v) => (v._id === id ? { ...v, status: "rejected", rejectionReason: reason } : v))
      );
      setToast({ message: "Volunteer rejected.", type: "info" });
    } catch (error) {
      setToast({ message: error.message, type: "error" });
    }
  };

  const startEdit = (volunteer) => {
    setEditingId(volunteer._id);
    setEditFormData(volunteer);
  };

  const saveEdit = async (id) => {
    try {
      const response = await fetch(apiUrl(`/api/volunteers/${id}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editFormData),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setVolunteers((current) =>
        current.map((v) => (v._id === id ? data : v))
      );
      setEditingId(null);
      setToast({ message: "Volunteer updated successfully!", type: "success" });
    } catch (error) {
      setToast({ message: error.message, type: "error" });
    }
  };

  const deleteVolunteer = async (id) => {
    try {
      const response = await fetch(apiUrl(`/api/volunteers/${id}`), {
        method: "DELETE",
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      setVolunteers((current) => current.filter((v) => v._id !== id));
      setDeleteConfirm(null);
      setToast({ message: "Volunteer deleted successfully.", type: "info" });
    } catch (error) {
      setToast({ message: error.message, type: "error" });
    }
  };

  const downloadCsv = () => {
    if (!filteredVolunteers.length) {
      setToast({ message: "No volunteers to export", type: "info" });
      return;
    }

    const headers = ["Name", "Email", "Phone", "City", "Skills", "Experience", "Status", "Created"];
    const rows = filteredVolunteers.map((v) => [
      v.name,
      v.email,
      v.phone,
      v.city || "",
      v.skills,
      v.experience,
      v.status,
      new Date(v.createdAt).toLocaleDateString(),
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map(toCsvValue).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "volunteers.csv";
    link.click();
    URL.revokeObjectURL(url);
    setToast({ message: "CSV downloaded successfully!", type: "success" });
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "approved":
        return "badge-approved";
      case "rejected":
        return "badge-rejected";
      default:
        return "badge-pending";
    }
  };

  const paginatedVolunteers = filteredVolunteers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredVolunteers.length / itemsPerPage);

  return (
    <>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <Modal
        isOpen={editingId !== null}
        title="Edit Volunteer"
        onClose={() => setEditingId(null)}
        onConfirm={() => saveEdit(editingId)}
        confirmText="Save"
      >
        {editingId && (
          <div className="edit-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={editFormData.name || ""}
                onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={editFormData.email || ""}
                onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={editFormData.notes || ""}
                onChange={(e) => setEditFormData({ ...editFormData, notes: e.target.value })}
                rows="3"
              />
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={deleteConfirm !== null}
        title="Confirm Delete"
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteVolunteer(deleteConfirm)}
        confirmText="Delete"
        isDanger
      >
        <p>Are you sure you want to delete this volunteer? This action cannot be undone.</p>
      </Modal>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Admin Dashboard</h2>
          <div className="header-buttons">
            <button className="btn btn-secondary" onClick={fetchVolunteers}>
              🔄 Refresh
            </button>
            <button className="btn btn-primary" onClick={downloadCsv}>
              📥 Download CSV
            </button>
          </div>
        </div>

        <StatisticsCard key={volunteers.length} />

        <div className="dashboard-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search by name, email, phone, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filters-row">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>

            <select
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="recent">Most Recent</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-message">Loading volunteers...</div>
        ) : filteredVolunteers.length === 0 ? (
          <div className="empty-message">No volunteers found matching your filters</div>
        ) : (
          <>
            <div className="volunteers-table-container">
              <table className="volunteers-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>Skills</th>
                    <th>Level</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedVolunteers.map((volunteer) => (
                    <tr key={volunteer._id} className={`row-${volunteer.status}`}>
                      <td className="name-cell">{volunteer.name}</td>
                      <td>{volunteer.email}</td>
                      <td>{volunteer.phone}</td>
                      <td>{volunteer.city || "-"}</td>
                      <td className="skills-cell">{volunteer.skills || "-"}</td>
                      <td>{volunteer.experience}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(volunteer.status)}`}>
                          {volunteer.status}
                        </span>
                      </td>
                      <td className="actions-cell">
                        <button
                          className="action-btn btn-edit"
                          onClick={() => startEdit(volunteer)}
                          title="Edit"
                        >
                          ✎
                        </button>
                        {volunteer.status === "pending" && (
                          <>
                            <button
                              className="action-btn btn-approve"
                              onClick={() => approveVolunteer(volunteer._id)}
                              title="Approve"
                            >
                              ✓
                            </button>
                            <button
                              className="action-btn btn-reject"
                              onClick={() => rejectVolunteer(volunteer._id)}
                              title="Reject"
                            >
                              ✕
                            </button>
                          </>
                        )}
                        <button
                          className="action-btn btn-delete"
                          onClick={() => setDeleteConfirm(volunteer._id)}
                          title="Delete"
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="btn btn-secondary"
                >
                  ← Previous
                </button>
                <span className="page-info">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="btn btn-secondary"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}
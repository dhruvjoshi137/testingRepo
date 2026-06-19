import React, { useState, useEffect } from "react";
import "../styles/Statistics.css";
import { apiUrl } from "../config/api";

export const StatisticsCard = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      const response = await fetch(apiUrl("/api/volunteers/stats"));
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to fetch statistics:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="stats-container loading">Loading statistics...</div>;
  }

  return (
    <div className="stats-container">
      <div className="stat-card stat-total">
        <div className="stat-icon">👥</div>
        <div className="stat-content">
          <div className="stat-label">Total</div>
          <div className="stat-value">{stats.total}</div>
        </div>
      </div>
      <div className="stat-card stat-pending">
        <div className="stat-icon">⏳</div>
        <div className="stat-content">
          <div className="stat-label">Pending</div>
          <div className="stat-value">{stats.pending}</div>
        </div>
      </div>
      <div className="stat-card stat-approved">
        <div className="stat-icon">✓</div>
        <div className="stat-content">
          <div className="stat-label">Approved</div>
          <div className="stat-value">{stats.approved}</div>
        </div>
      </div>
      <div className="stat-card stat-rejected">
        <div className="stat-icon">✕</div>
        <div className="stat-content">
          <div className="stat-label">Rejected</div>
          <div className="stat-value">{stats.rejected}</div>
        </div>
      </div>
    </div>
  );
};

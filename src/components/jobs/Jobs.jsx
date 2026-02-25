import React, { useState } from 'react';
import { ToastContainer } from '../Toast';
import './Jobs.css';

const Jobs = () => {
  // Toast message state
  const [toasts, setToasts] = useState([]);

  // Show toast function with auto-hide
  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
  };

  // Remove toast
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Sample Jobs Data
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "TechCorp",
      location: "Hyderabad, India",
      time: "2 days ago",
      logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop"
    },
    {
      id: 2,
      title: "Data Analyst",
      company: "DataWorks",
      location: "Bangalore, India",
      time: "1 day ago",
      logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100&h=100&fit=crop"
    },
    {
      id: 3,
      title: "React Developer Intern",
      company: "InnovateX",
      location: "Remote",
      time: "5 hours ago",
      logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=100&h=100&fit=crop"
    }
  ];

  return (
    <div className="jobs-page">
      {/* Toast Container */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      
      <div className="jobs-container">
        {/* Left Sidebar */}
        <div className="jobs-left">
          <div className="sidebar-card">
            <div className="sidebar-item">
              <span className="sidebar-item-text">My jobs</span>
            </div>
            <div className="sidebar-item">
              <span className="sidebar-item-text">Jobs alerts</span>
            </div>
            <div className="sidebar-item">
              <span className="sidebar-item-text">Applications</span>
            </div>
            <div className="sidebar-item">
              <span className="sidebar-item-text">Saved jobs</span>
            </div>
            <div className="sidebar-item">
              <span className="sidebar-item-text">Interview prep</span>
            </div>
          </div>
        </div>

        {/* Center Section - Job Cards */}
        <div className="jobs-center">
          <div className="jobs-header">
            <h2>Recommended for you</h2>
          </div>

          {jobs.map(job => (
            <div key={job.id} className="job-card">
              <div className="job-card-header">
                <img src={job.logo} alt={job.company} className="company-logo" />
                <div className="job-info">
                  <h3 className="job-title">{job.title}</h3>
                  <p className="company-name">{job.company}</p>
                  <p className="job-location">{job.location}</p>
                  <p className="job-time">{job.time}</p>
                </div>
              </div>
              <div className="job-card-actions">
                <button 
                  className="apply-btn"
                  onClick={() => showToast("Application submitted")}
                >
                  Apply
                </button>
                <button 
                  className="save-btn"
                  onClick={() => showToast("Job saved")}
                >
                  Save
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Sidebar */}
        <div className="jobs-right">
          <div className="sidebar-card">
            <h3>Your job searching tips</h3>
            <div className="tip-item">
              <span className="tip-icon">💡</span>
              <span className="tip-text">Add skills to stand out</span>
            </div>
            <div className="tip-item">
              <span className="tip-icon">📄</span>
              <span className="tip-text">Upload your resume</span>
            </div>
            <div className="tip-item">
              <span className="tip-icon">🔔</span>
              <span className="tip-text">Set up job alerts</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;

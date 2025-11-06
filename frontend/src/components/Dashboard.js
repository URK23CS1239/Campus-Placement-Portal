import React, { useState } from 'react';
import './Dashboard.css';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [message, setMessage] = useState('');

  const placementStats = {
    totalCompanies: 45,
    upcomingDrives: 8,
    placedStudents: 156,
    averagePackage: '8.5 LPA'
  };

  const upcomingDrives = [
    { company: 'Microsoft', date: '2025-11-15', role: 'Software Engineer', package: '25 LPA' },
    { company: 'Google', date: '2025-11-18', role: 'Full Stack Developer', package: '28 LPA' },
    { company: 'Amazon', date: '2025-11-20', role: 'SDE-1', package: '22 LPA' }
  ];

  const handleApply = async (drive) => {
    try {
      const response = await fetch('http://localhost:5000/api/applications/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          companyName: drive.company,
          role: drive.role,
          date: drive.date,
          package: drive.package
        })
      });

      const data = await response.json();
      setMessage(data.message || 'Application submitted successfully!');
      alert('Application submitted successfully!');
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to submit application. Please try again.');
    }
  };

  const handleQuickLink = (action) => {
    switch(action) {
      case 'profile':
        // Store current user data
        localStorage.setItem('editProfile', JSON.stringify(user));
        alert('Profile update feature will be available soon!');
        break;
      case 'resume':
        alert('Resume builder will be available soon!');
        break;
      case 'tests':
        alert('Mock tests will be available soon!');
        break;
      case 'interview':
        alert('Interview preparation resources will be available soon!');
        break;
      default:
        break;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user.full_name || user.username || 'User'}</h1>
        <p className="subtitle">Campus Placement Portal</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Companies</h3>
          <div className="stat-value">{placementStats.totalCompanies}</div>
        </div>
        <div className="stat-card">
          <h3>Upcoming Drives</h3>
          <div className="stat-value">{placementStats.upcomingDrives}</div>
        </div>
        <div className="stat-card">
          <h3>Students Placed</h3>
          <div className="stat-value">{placementStats.placedStudents}</div>
        </div>
        <div className="stat-card">
          <h3>Average Package</h3>
          <div className="stat-value">{placementStats.averagePackage}</div>
        </div>
      </div>

      <div className="upcoming-drives-section">
        <h2>Upcoming Placement Drives</h2>
        <div className="drives-table">
          <div className="table-header">
            <div>Company</div>
            <div>Date</div>
            <div>Role</div>
            <div>Package</div>
            <div>Action</div>
          </div>
          {upcomingDrives.map((drive, index) => (
            <div className="table-row" key={index}>
              <div>{drive.company}</div>
              <div>{new Date(drive.date).toLocaleDateString()}</div>
              <div>{drive.role}</div>
              <div>{drive.package}</div>
              <div>
                <button 
                  className="apply-btn"
                  onClick={() => handleApply(drive)}
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {message && (
        <div className="message-banner">
          {message}
        </div>
      )}

      <div className="quick-links">
        <h2>Quick Links</h2>
        <div className="links-grid">
          <button 
            className="quick-link-btn"
            onClick={() => handleQuickLink('profile')}
          >
            Update Profile
          </button>
          <button 
            className="quick-link-btn"
            onClick={() => handleQuickLink('resume')}
          >
            Resume Builder
          </button>
          <button 
            className="quick-link-btn"
            onClick={() => handleQuickLink('tests')}
          >
            Mock Tests
          </button>
          <button 
            className="quick-link-btn"
            onClick={() => handleQuickLink('interview')}
          >
            Interview Prep
          </button>
        </div>
      </div>
    </div>
  );
}

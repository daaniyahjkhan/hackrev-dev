import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AdminDashboard.css';
import { categories, issuesData, getIssuesByCategory, getIssueCounts } from './data/issuesData';

function AdminDashboard() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedIssue, setSelectedIssue] = useState(null);

  const handleLogout = () => {
    navigate('/');
  };

  const filteredIssues = getIssuesByCategory(selectedCategory);
  const issueCounts = getIssueCounts();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'pending': return 'status-pending';
      case 'in-progress': return 'status-in-progress';
      case 'resolved': return 'status-resolved';
      default: return '';
    }
  };

  return (
    <div className="admin-page">
      {/* Header */}
      <header className="admin-header">
        <div className="header-content">
          <div className="header-left">
            <svg className="header-logo" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h1 className="header-title">Civic Issue Reporter - Admin</h1>
          </div>
          <div className="header-actions">
            <button className="nav-btn" onClick={() => navigate('/admin/analytics')}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3V21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18 17L13 12L9 16L3 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Analytics</span>
            </button>
            <button className="nav-btn" onClick={() => navigate('/admin/city-map')}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>City Map</span>
            </button>
            <button className="logout-btn" onClick={handleLogout}>
              <svg className="logout-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-container">
          {/* Dashboard Title */}
          <div className="dashboard-header">
            <h2 className="dashboard-title">Issue Management Dashboard</h2>
            <p className="dashboard-subtitle">Review and manage reported civic issues</p>
          </div>

          {/* Category Filters */}
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
                style={{ '--category-color': category.color }}
              >
                <span className="category-name">{category.name}</span>
                <span className="category-count">{issueCounts[category.id]}</span>
              </button>
            ))}
          </div>

          {/* Issues List */}
          <div className="issues-section">
            <div className="issues-header">
              <h3 className="issues-title">
                {selectedCategory === 'all' ? 'All Issues' : categories.find(c => c.id === selectedCategory)?.name}
                <span className="issues-count">({filteredIssues.length})</span>
              </h3>
            </div>

            <div className="issues-grid">
              {filteredIssues.map(issue => (
                <div
                  key={issue.id}
                  className="issue-card"
                  onClick={() => setSelectedIssue(issue)}
                >
                  <div className="issue-image">
                    <img src={issue.photoUrl} alt={issue.title} />
                    <span className={`severity-badge ${issue.severity}`}>
                      {issue.severity}
                    </span>
                  </div>
                  <div className="issue-content">
                    <h4 className="issue-title">{issue.title}</h4>
                    <div className="issue-location">
                      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {issue.location}
                    </div>
                    <p className="issue-description">{issue.description.substring(0, 100)}...</p>
                    <div className="issue-meta">
                      <span className={`status-badge ${getStatusBadgeClass(issue.status)}`}>
                        {issue.status.replace('-', ' ')}
                      </span>
                      <span className="issue-date">{formatDate(issue.reportedDate)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredIssues.length === 0 && (
              <div className="no-issues">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p>No issues found in this category</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Issue Detail Modal */}
      {selectedIssue && (
        <div className="modal-overlay" onClick={() => setSelectedIssue(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedIssue(null)}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedIssue.photoUrl} alt={selectedIssue.title} />
              </div>
              <div className="modal-details">
                <div className="modal-header-section">
                  <h3 className="modal-title">{selectedIssue.title}</h3>
                  <span className={`severity-badge ${selectedIssue.severity}`}>
                    {selectedIssue.severity}
                  </span>
                </div>
                <div className="modal-info-grid">
                  <div className="info-item">
                    <span className="info-label">Status:</span>
                    <span className={`status-badge ${getStatusBadgeClass(selectedIssue.status)}`}>
                      {selectedIssue.status.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Reported:</span>
                    <span className="info-value">{formatDate(selectedIssue.reportedDate)}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Reported by:</span>
                    <span className="info-value">{selectedIssue.reportedBy}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Location:</span>
                    <span className="info-value">{selectedIssue.location}</span>
                  </div>
                </div>
                <div className="modal-description">
                  <h4>Description</h4>
                  <p>{selectedIssue.description}</p>
                </div>
                <div className="modal-map">
                  <h4>Location on Map</h4>
                  <div className="map-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <p>Coordinates: {selectedIssue.coordinates[0]}, {selectedIssue.coordinates[1]}</p>
                    <small>Interactive map will be displayed here</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;


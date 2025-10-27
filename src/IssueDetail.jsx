import { useParams, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './AdminDashboard.css';
import { issuesData } from './data/issuesData';
import L from 'leaflet';

// Fix for default marker icon in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function IssueDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const issue = issuesData.find(i => i.id === parseInt(id));

  if (!issue) {
    return (
      <div className="admin-page">
        <div className="admin-container">
          <div className="error-message">
            <h2>Issue Not Found</h2>
            <button onClick={() => navigate('/admin')}>Back to Dashboard</button>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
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
            <button className="back-btn" onClick={() => navigate('/admin')}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Back to Dashboard
            </button>
          </div>
          <button className="logout-btn" onClick={() => navigate('/')}>
            <svg className="logout-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M16 17L21 12L16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-container">
          <div className="issue-detail-page">
            <div className="detail-header">
              <div>
                <h2 className="detail-title">{issue.title}</h2>
                <p className="detail-subtitle">Issue #{issue.id}</p>
              </div>
              <span className={`severity-badge ${issue.severity}`}>
                {issue.severity}
              </span>
            </div>

            <div className="detail-grid">
              {/* Left Column - Image and Info */}
              <div className="detail-left">
                <div className="detail-image-card">
                  <img src={issue.photoUrl} alt={issue.title} />
                </div>

                <div className="detail-info-card">
                  <h3>Issue Information</h3>
                  <div className="info-grid">
                    <div className="info-row">
                      <span className="info-label">Status:</span>
                      <span className={`status-badge ${getStatusBadgeClass(issue.status)}`}>
                        {issue.status.replace('-', ' ')}
                      </span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Reported Date:</span>
                      <span className="info-value">{formatDate(issue.reportedDate)}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Reported By:</span>
                      <span className="info-value">{issue.reportedBy}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Location:</span>
                      <span className="info-value">{issue.location}</span>
                    </div>
                    <div className="info-row">
                      <span className="info-label">Coordinates:</span>
                      <span className="info-value">
                        {issue.coordinates[0].toFixed(4)}, {issue.coordinates[1].toFixed(4)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Description and Map */}
              <div className="detail-right">
                <div className="detail-description-card">
                  <h3>Description</h3>
                  <p>{issue.description}</p>
                </div>

                <div className="detail-map-card">
                  <h3>Location on Map</h3>
                  <div className="map-container">
                    <MapContainer 
                      center={issue.coordinates} 
                      zoom={15} 
                      style={{ height: '400px', width: '100%', borderRadius: '12px' }}
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      <Marker position={issue.coordinates}>
                        <Popup>
                          <strong>{issue.title}</strong><br />
                          {issue.location}
                        </Popup>
                      </Marker>
                    </MapContainer>
                  </div>
                </div>

                <div className="detail-actions">
                  <button className="action-btn primary">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.7088 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Mark as Resolved
                  </button>
                  <button className="action-btn secondary">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Assign to Department
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default IssueDetail;


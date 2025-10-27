import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './AdminDashboard.css';
import { issuesData, categories } from './data/issuesData';
import L from 'leaflet';

// Fix for default marker icon in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons based on severity
const createCustomIcon = (severity) => {
  const colors = {
    critical: '#dc2626',
    high: '#f59e0b',
    medium: '#3b82f6',
    low: '#10b981'
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background-color: ${colors[severity]};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

function CityMap() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [hoveredIssue, setHoveredIssue] = useState(null);

  // Calculate center of all issues
  const centerLat = issuesData.reduce((sum, issue) => sum + issue.coordinates[0], 0) / issuesData.length;
  const centerLng = issuesData.reduce((sum, issue) => sum + issue.coordinates[1], 0) / issuesData.length;

  const filteredIssues = selectedCategory === 'all' 
    ? issuesData 
    : issuesData.filter(issue => issue.category === selectedCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric'
    });
  };

  // Calculate issue density for heatmap circles
  const getHeatmapRadius = (coordinates) => {
    const nearby = issuesData.filter(issue => {
      const distance = Math.sqrt(
        Math.pow(issue.coordinates[0] - coordinates[0], 2) +
        Math.pow(issue.coordinates[1] - coordinates[1], 2)
      );
      return distance < 0.02; // Approximately 2km
    });
    return nearby.length * 100; // Radius based on density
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
          <div className="header-actions">
            <button className="nav-btn" onClick={() => navigate('/admin/analytics')}>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3V21H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18 17L13 12L9 16L3 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Analytics</span>
            </button>
            <button className="logout-btn" onClick={() => navigate('/')}>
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
        <div className="city-map-container">
          <div className="map-sidebar">
            <div className="map-controls">
              <h3 className="controls-title">Map Controls</h3>
              
              {/* Heatmap Toggle */}
              <div className="control-group">
                <label className="toggle-label">
                  <input
                    type="checkbox"
                    checked={showHeatmap}
                    onChange={(e) => setShowHeatmap(e.target.checked)}
                    className="toggle-input"
                  />
                  <span className="toggle-slider"></span>
                  <span className="toggle-text">Show Heatmap</span>
                </label>
              </div>

              {/* Category Filter */}
              <div className="control-group">
                <h4 className="control-subtitle">Filter by Severity</h4>
                <div className="category-filters-vertical">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      className={`category-filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category.id)}
                      style={{ '--category-color': category.color }}
                    >
                      <span className="filter-dot" style={{ backgroundColor: category.color }}></span>
                      <span className="filter-name">{category.name}</span>
                      <span className="filter-count">
                        {category.id === 'all' 
                          ? issuesData.length 
                          : issuesData.filter(i => i.category === category.id).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="control-group">
                <h4 className="control-subtitle">Legend</h4>
                <div className="map-legend">
                  <div className="legend-item">
                    <div className="legend-marker" style={{ backgroundColor: '#dc2626' }}></div>
                    <span>Critical</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-marker" style={{ backgroundColor: '#f59e0b' }}></div>
                    <span>High Priority</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-marker" style={{ backgroundColor: '#3b82f6' }}></div>
                    <span>Medium Priority</span>
                  </div>
                  <div className="legend-item">
                    <div className="legend-marker" style={{ backgroundColor: '#10b981' }}></div>
                    <span>Low Priority</span>
                  </div>
                </div>
              </div>

              {/* Issue Count */}
              <div className="control-group">
                <div className="issue-count-display">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div>
                    <p className="count-label">Showing</p>
                    <p className="count-value">{filteredIssues.length} Issues</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hovered Issue Info */}
            {hoveredIssue && (
              <div className="hovered-issue-card">
                <h4>{hoveredIssue.title}</h4>
                <p className="hovered-location">{hoveredIssue.location}</p>
                <span className={`severity-badge ${hoveredIssue.severity}`}>
                  {hoveredIssue.severity}
                </span>
                <p className="hovered-date">{formatDate(hoveredIssue.reportedDate)}</p>
              </div>
            )}
          </div>

          <div className="map-main">
            <div className="map-header">
              <h2 className="map-title">City-Wide Issue Map</h2>
              <p className="map-subtitle">Interactive map showing all reported civic issues</p>
            </div>
            
            <div className="map-wrapper">
              <MapContainer 
                center={[centerLat, centerLng]} 
                zoom={13} 
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {/* Heatmap Circles */}
                {showHeatmap && filteredIssues.map((issue, index) => (
                  <Circle
                    key={`heat-${issue.id}`}
                    center={issue.coordinates}
                    radius={getHeatmapRadius(issue.coordinates)}
                    pathOptions={{
                      fillColor: categories.find(c => c.id === issue.category)?.color || '#64748b',
                      fillOpacity: 0.15,
                      stroke: false,
                    }}
                  />
                ))}

                {/* Issue Markers */}
                {filteredIssues.map((issue) => (
                  <Marker
                    key={issue.id}
                    position={issue.coordinates}
                    icon={createCustomIcon(issue.severity)}
                    eventHandlers={{
                      mouseover: () => setHoveredIssue(issue),
                      mouseout: () => setHoveredIssue(null),
                    }}
                  >
                    <Popup>
                      <div className="map-popup">
                        <h4>{issue.title}</h4>
                        <p className="popup-location">{issue.location}</p>
                        <span className={`severity-badge ${issue.severity}`}>
                          {issue.severity}
                        </span>
                        <p className="popup-date">{formatDate(issue.reportedDate)}</p>
                        <p className="popup-description">{issue.description.substring(0, 100)}...</p>
                        <button 
                          className="popup-btn"
                          onClick={() => navigate(`/admin/issue/${issue.id}`)}
                        >
                          View Details
                        </button>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CityMap;


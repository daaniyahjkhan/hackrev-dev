// Sample data for civic issues

export const categories = [
  { id: 'all', name: 'All Issues', severity: 'all', color: '#64748b' },
  { id: 'critical', name: 'Critical', severity: 'critical', color: '#dc2626' },
  { id: 'high', name: 'High Priority', severity: 'high', color: '#f59e0b' },
  { id: 'medium', name: 'Medium Priority', severity: 'medium', color: '#3b82f6' },
  { id: 'low', name: 'Low Priority', severity: 'low', color: '#10b981' }
];

export const issuesData = [
  {
    id: 1,
    title: 'Large Pothole on Main Street',
    description: 'A large pothole has formed on Main Street near the intersection with Oak Avenue. It poses a significant hazard to vehicles and cyclists. The pothole is approximately 2 feet wide and 6 inches deep.',
    location: 'Main Street & Oak Avenue',
    coordinates: [40.7128, -74.0060], // NYC coordinates
    category: 'critical',
    severity: 'critical',
    status: 'pending',
    reportedDate: '2025-10-20T10:30:00',
    reportedBy: 'John Doe',
    photoUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'
  },
  {
    id: 2,
    title: 'Broken Streetlight',
    description: 'Streetlight at the corner of Elm Street is not functioning. This creates a safety concern for pedestrians walking at night.',
    location: 'Elm Street & 5th Avenue',
    coordinates: [40.7580, -73.9855],
    category: 'high',
    severity: 'high',
    status: 'in-progress',
    reportedDate: '2025-10-21T14:15:00',
    reportedBy: 'Jane Smith',
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400'
  },
  {
    id: 3,
    title: 'Graffiti on Public Building',
    description: 'Vandalism on the side of the community center building. Multiple spray-painted tags covering approximately 20 square feet.',
    location: 'Community Center, Park Avenue',
    coordinates: [40.7489, -73.9680],
    category: 'medium',
    severity: 'medium',
    status: 'pending',
    reportedDate: '2025-10-22T09:00:00',
    reportedBy: 'Mike Johnson',
    photoUrl: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400'
  },
  {
    id: 4,
    title: 'Overflowing Trash Bin',
    description: 'Public trash bin at Central Park entrance is overflowing. Trash is scattered around the area, creating an unsightly and unhygienic situation.',
    location: 'Central Park Entrance',
    coordinates: [40.7829, -73.9654],
    category: 'medium',
    severity: 'medium',
    status: 'resolved',
    reportedDate: '2025-10-18T16:45:00',
    reportedBy: 'Sarah Williams',
    photoUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=400'
  },
  {
    id: 5,
    title: 'Damaged Sidewalk',
    description: 'Cracked and uneven sidewalk on Broadway creates a tripping hazard. Several sections are raised and broken.',
    location: 'Broadway & 42nd Street',
    coordinates: [40.7590, -73.9845],
    category: 'high',
    severity: 'high',
    status: 'pending',
    reportedDate: '2025-10-23T11:20:00',
    reportedBy: 'Robert Brown',
    photoUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400'
  },
  {
    id: 6,
    title: 'Fallen Tree Branch',
    description: 'Large tree branch has fallen and is blocking part of the bike lane on River Road. Needs immediate removal.',
    location: 'River Road',
    coordinates: [40.7200, -74.0100],
    category: 'critical',
    severity: 'critical',
    status: 'in-progress',
    reportedDate: '2025-10-24T08:00:00',
    reportedBy: 'Emily Davis',
    photoUrl: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=400'
  },
  {
    id: 7,
    title: 'Faded Crosswalk Markings',
    description: 'Pedestrian crosswalk markings are severely faded and barely visible, especially at night. This is a safety concern.',
    location: 'School Street & Maple Avenue',
    coordinates: [40.7350, -73.9950],
    category: 'medium',
    severity: 'medium',
    status: 'pending',
    reportedDate: '2025-10-19T13:30:00',
    reportedBy: 'David Martinez',
    photoUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400'
  },
  {
    id: 8,
    title: 'Leaking Fire Hydrant',
    description: 'Fire hydrant continuously leaking water, creating a puddle and potential ice hazard in cold weather.',
    location: 'Washington Street',
    coordinates: [40.7410, -74.0050],
    category: 'high',
    severity: 'high',
    status: 'resolved',
    reportedDate: '2025-10-17T10:00:00',
    reportedBy: 'Lisa Anderson',
    photoUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400'
  },
  {
    id: 9,
    title: 'Illegal Dumping',
    description: 'Large pile of construction debris dumped illegally in the alley behind Market Street. Includes wood, drywall, and other materials.',
    location: 'Alley behind Market Street',
    coordinates: [40.7250, -73.9900],
    category: 'high',
    severity: 'high',
    status: 'pending',
    reportedDate: '2025-10-25T15:00:00',
    reportedBy: 'Chris Taylor',
    photoUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=400'
  },
  {
    id: 10,
    title: 'Broken Park Bench',
    description: 'Park bench in Liberty Park has broken slats and is unsafe to sit on. Needs repair or replacement.',
    location: 'Liberty Park',
    coordinates: [40.7450, -73.9750],
    category: 'low',
    severity: 'low',
    status: 'pending',
    reportedDate: '2025-10-26T12:00:00',
    reportedBy: 'Amanda White',
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400'
  },
  {
    id: 11,
    title: 'Missing Stop Sign',
    description: 'Stop sign at the intersection has been knocked down or stolen. This is a critical safety issue.',
    location: 'Pine Street & Cedar Avenue',
    coordinates: [40.7300, -74.0020],
    category: 'critical',
    severity: 'critical',
    status: 'in-progress',
    reportedDate: '2025-10-26T07:30:00',
    reportedBy: 'Kevin Harris',
    photoUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400'
  },
  {
    id: 12,
    title: 'Overgrown Vegetation',
    description: 'Bushes and trees along the sidewalk have grown over the path, making it difficult for pedestrians to pass.',
    location: 'Garden Lane',
    coordinates: [40.7550, -73.9700],
    category: 'low',
    severity: 'low',
    status: 'pending',
    reportedDate: '2025-10-15T14:00:00',
    reportedBy: 'Nancy Clark',
    photoUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400'
  },
  {
    id: 13,
    title: 'Malfunctioning Traffic Light',
    description: 'Traffic light stuck on red in all directions, causing traffic congestion and confusion.',
    location: 'Highway 101 & Exit 5',
    coordinates: [40.7650, -73.9600],
    category: 'critical',
    severity: 'critical',
    status: 'resolved',
    reportedDate: '2025-10-16T17:00:00',
    reportedBy: 'Tom Lewis',
    photoUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400'
  },
  {
    id: 14,
    title: 'Clogged Storm Drain',
    description: 'Storm drain clogged with leaves and debris, causing water to pool on the street during rain.',
    location: 'Valley Road',
    coordinates: [40.7150, -73.9850],
    category: 'medium',
    severity: 'medium',
    status: 'pending',
    reportedDate: '2025-10-27T09:15:00',
    reportedBy: 'Patricia Walker',
    photoUrl: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400'
  },
  {
    id: 15,
    title: 'Broken Playground Equipment',
    description: 'Swing set in the playground has broken chains. Unsafe for children to use.',
    location: 'Riverside Playground',
    coordinates: [40.7380, -73.9920],
    category: 'high',
    severity: 'high',
    status: 'in-progress',
    reportedDate: '2025-10-27T10:45:00',
    reportedBy: 'Jennifer Hall',
    photoUrl: 'https://images.unsplash.com/photo-1560525821-d5615ef80c0b?w=400'
  }
];

// Helper function to get issues by category
export const getIssuesByCategory = (categoryId) => {
  if (categoryId === 'all') {
    return issuesData;
  }
  return issuesData.filter(issue => issue.category === categoryId);
};

// Helper function to get issue counts by category
export const getIssueCounts = () => {
  const counts = {
    all: issuesData.length,
    critical: 0,
    high: 0,
    medium: 0,
    low: 0
  };

  issuesData.forEach(issue => {
    counts[issue.category]++;
  });

  return counts;
};

// Helper function to get issue counts by status
export const getStatusCounts = () => {
  const counts = {
    pending: 0,
    'in-progress': 0,
    resolved: 0
  };

  issuesData.forEach(issue => {
    counts[issue.status]++;
  });

  return counts;
};

// Helper function to get issues by date range (for analytics)
export const getIssuesByDateRange = (days = 30) => {
  const now = new Date();
  const dateMap = {};

  issuesData.forEach(issue => {
    const issueDate = new Date(issue.reportedDate);
    const daysDiff = Math.floor((now - issueDate) / (1000 * 60 * 60 * 24));
    
    if (daysDiff <= days) {
      const dateKey = issueDate.toISOString().split('T')[0];
      if (!dateMap[dateKey]) {
        dateMap[dateKey] = 0;
      }
      dateMap[dateKey]++;
    }
  });

  return dateMap;
};


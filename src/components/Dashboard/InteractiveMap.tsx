import { useEffect, useRef, useState } from 'react';
import { type Issue, categoryIcons } from './mockData';

declare global {
  interface Window {
    google: any;
  }
}

interface InteractiveMapProps {
  issues: Issue[];
  onIssueSelect: (issue: Issue) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
  userRole: 'Admin' | 'Staff';
  currentUserDepartment?: string;
}

export function InteractiveMap({ 
  issues, 
  onIssueSelect, 
  center = { lat: 40.7128, lng: -74.0060 }, // Default to NYC
  zoom = 12,
  userRole,
  currentUserDepartment
}: InteractiveMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const markers = useRef<any[]>([]);
  const [isMapReady, setIsMapReady] = useState(false);

  // Initialize map
  useEffect(() => {
    const initializeMap = () => {
      if (!mapRef.current) return;

      // Create mock map with grid background
      const mockMap = document.createElement('div');
      mockMap.className = 'w-full h-full bg-gradient-to-br from-blue-50 via-green-50 to-blue-100 relative overflow-hidden';
      
      // Add street grid
      const gridOverlay = document.createElement('div');
      gridOverlay.className = 'absolute inset-0 opacity-20';
      
      // Horizontal lines
      for (let i = 0; i < 15; i++) {
        const line = document.createElement('div');
        line.className = 'absolute w-full h-px bg-gray-400';
        line.style.top = `${i * 6.67}%`;
        gridOverlay.appendChild(line);
      }
      
      // Vertical lines
      for (let i = 0; i < 15; i++) {
        const line = document.createElement('div');
        line.className = 'absolute h-full w-px bg-gray-400';
        line.style.left = `${i * 6.67}%`;
        gridOverlay.appendChild(line);
      }
      
      mockMap.appendChild(gridOverlay);
      
      // Clear and append
      if (mapRef.current) {
        mapRef.current.innerHTML = '';
        mapRef.current.appendChild(mockMap);
      }
      
      map.current = mockMap;
      setIsMapReady(true);
    };

    // For demo purposes, use mock map
    initializeMap();
  }, [center.lat, center.lng, zoom]);

  // Update markers when issues change
  useEffect(() => {
    if (!isMapReady || !map.current) return;

    // Clear existing markers
    markers.current.forEach(marker => {
      if (marker.parentNode) {
        marker.parentNode.removeChild(marker);
      }
    });
    markers.current = [];

    // Filter issues based on user role
    const filteredIssues = userRole === 'Admin' 
      ? issues 
      : issues.filter(issue => issue.department === currentUserDepartment);

    // Add markers for each issue
    filteredIssues.forEach((issue, index) => {
      const marker = document.createElement('div');
      marker.className = 'absolute cursor-pointer transition-transform hover:scale-110 z-10';
      
      // Calculate position (mock positioning based on index and some randomization)
      const baseX = 15 + (index % 10) * 8;
      const baseY = 15 + Math.floor(index / 10) * 12;
      const randomOffsetX = (Math.sin(index) * 5);
      const randomOffsetY = (Math.cos(index) * 5);
      
      marker.style.left = `${baseX + randomOffsetX}%`;
      marker.style.top = `${baseY + randomOffsetY}%`;
      
      // Create marker content
      const markerContent = document.createElement('div');
      markerContent.className = `
        w-10 h-10 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-lg
        ${getPriorityColor(issue.priority)} relative
      `;
      
      // Add priority ring for urgent issues
      if (issue.priority === 'urgent') {
        markerContent.className += ' animate-pulse';
        const ring = document.createElement('div');
        ring.className = 'absolute inset-0 rounded-full border-2 border-red-400 animate-ping';
        markerContent.appendChild(ring);
      }
      
      markerContent.innerHTML = `<span class="text-white relative z-10">${categoryIcons[issue.category]}</span>`;
      
      // Add status indicator
      const statusIndicator = document.createElement('div');
      statusIndicator.className = `absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(issue.status)}`;
      markerContent.appendChild(statusIndicator);
      
      marker.appendChild(markerContent);
      
      // Add tooltip
      const tooltip = document.createElement('div');
      tooltip.className = `
        absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 
        bg-black text-white text-xs rounded whitespace-nowrap opacity-0 
        transition-opacity duration-200 pointer-events-none z-20
      `;
      tooltip.textContent = `${issue.referenceId}: ${issue.title}`;
      marker.appendChild(tooltip);
      
      // Add hover events
      marker.addEventListener('mouseenter', () => {
        tooltip.style.opacity = '1';
      });
      
      marker.addEventListener('mouseleave', () => {
        tooltip.style.opacity = '0';
      });
      
      // Add click event
      marker.addEventListener('click', () => {
        onIssueSelect(issue);
      });
      
      map.current.appendChild(marker);
      markers.current.push(marker);
    });
  }, [issues, isMapReady, onIssueSelect, userRole, currentUserDepartment]);

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'pending': 
      case 'open': return 'bg-orange-400';
      case 'assigned': return 'bg-blue-400';
      case 'in-progress': return 'bg-purple-400';
      case 'resolved': return 'bg-green-400';
      case 'closed': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="w-full h-full relative">
      {/* Map container */}
      <div
        ref={mapRef}
        className="w-full h-full rounded-lg overflow-hidden"
        style={{ minHeight: '400px' }}
      />
      
      {/* Map legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border">
        <h4 className="text-sm mb-2">Issue Priority</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span>Urgent</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span>High</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span>Medium</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span>Low</span>
          </div>
        </div>
        
        <h4 className="text-sm mb-2 mt-3">Status Indicators</h4>
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-orange-400"></div>
            <span>Pending</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-blue-400"></div>
            <span>Assigned</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-purple-400"></div>
            <span>In Progress</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
            <span>Resolved</span>
          </div>
        </div>
      </div>

      {/* Map info overlay */}
      <div className="absolute top-4 right-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border">
          <div className="text-sm">
            <div className="text-muted-foreground">Viewing as:</div>
            <div className="font-medium">
              {userRole === 'Admin' ? 'Municipal Admin' : `${currentUserDepartment} Staff`}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {userRole === 'Admin' 
                ? `All issues (${issues.length})` 
                : `Department issues (${issues.filter(i => i.department === currentUserDepartment).length})`
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
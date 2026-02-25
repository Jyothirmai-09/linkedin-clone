import React from 'react';
import { FaNewspaper, FaBriefcase } from 'react-icons/fa';
import './SidebarRight.css';

const SidebarRight = () => {
  // News items data - 5 items with clickable titles and small grey timestamps
  const newsItems = [
    { id: 1, title: 'Top 10 skills for 2024', timestamp: '2h ago' },
    { id: 2, title: 'AI in the workplace', timestamp: '4h ago' },
    { id: 3, title: 'Remote work trends', timestamp: '6h ago' },
    { id: 4, title: 'Tech industry hiring surge', timestamp: '8h ago' },
    { id: 5, title: 'New features coming to LinkedIn', timestamp: '1d ago' },
  ];

  // Job updates data
  const jobUpdates = [
    { id: 1, title: 'Senior React Developer', company: 'TechCorp Inc.', location: 'San Francisco, CA', posted: '2h ago' },
    { id: 2, title: 'UX/UI Designer', company: 'DesignStudio', location: 'New York, NY', posted: '4h ago' },
    { id: 3, title: 'Data Scientist', company: 'DataTech Solutions', location: 'Austin, TX', posted: '6h ago' },
    { id: 4, title: 'Full Stack Engineer', company: 'StartupXYZ', location: 'Seattle, WA', posted: '8h ago' },
    { id: 5, title: 'Product Manager', company: 'InnovateLabs', location: 'Boston, MA', posted: '1d ago' },
  ];

  return (
    <div className="sidebar-right">
      <div className="sidebar-card news-section">
        <h3><FaNewspaper className="section-icon" /> LinkedIn News</h3>
        <ul className="news-list">
          {newsItems.map(news => (
            <li key={news.id} className="news-item">
              <a href="#" className="news-title">{news.title}</a>
              <span className="news-timestamp">{news.timestamp}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-card jobs-section">
        <h3><FaBriefcase className="section-icon" /> Job Updates</h3>
        <ul className="jobs-list">
          {jobUpdates.map(job => (
            <li key={job.id} className="job-item">
              <p className="job-title">{job.title}</p>
              <p className="job-company">{job.company}</p>
              <p className="job-location">{job.location}</p>
              <span className="job-posted">{job.posted}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SidebarRight;

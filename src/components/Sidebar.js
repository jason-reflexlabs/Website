import React from 'react';

function Sidebar({ activeSection, isDarkMode, scrollToSection }) {
  const handleClick = (sectionId) => {
    scrollToSection(sectionId);
  };

  return (
    <div className={`floating-sidebar ${isDarkMode ? 'dark-mode' : ''}`} id="floating-sidebar">
      <div className="sidebar-item">
        <span className={`sidebar-label ${activeSection === 'about-reflexlabs' ? 'active' : ''}`}>
          About Reflexlabs
        </span>
        <div className="sidebar-line"></div>
      </div>
      <ul className="sidebar-menu">
        <li
          className={activeSection === 'mission' ? 'active' : ''}
          data-section="mission"
          onClick={() => handleClick('mission')}
        >
          Mission
        </li>
        <li
          className={activeSection === 'name' ? 'active' : ''}
          data-section="name"
          onClick={() => handleClick('name')}
        >
          About
        </li>
        <li
          className={activeSection === 'promises' ? 'active' : ''}
          data-section="promises"
          onClick={() => handleClick('promises')}
        >
          Promises
        </li>
        <li
          className={activeSection === 'team' ? 'active' : ''}
          data-section="team"
          onClick={() => handleClick('team')}
        >
          Founders
        </li>
        <li
          className={activeSection === 'contact' ? 'active' : ''}
          data-section="contact"
          onClick={() => handleClick('contact')}
        >
          Contact
        </li>
      </ul>
      <div className="sidebar-gradient"></div>
    </div>
  );
}

export default Sidebar;

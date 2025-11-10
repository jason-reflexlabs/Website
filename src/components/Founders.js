import React from 'react';

function Founders() {
  return (
    <section className="team-section" id="team">
      <div className="container">
        <div className="team-content">
          <h2 className="section-title-white">Founders & CEOs</h2>

          <div className="team-grid founders-grid">
            <div className="team-member">
              <div className="member-photo">
                <img src="/Managing_Director.JPG" alt="Managing Director" className="member-img" />
              </div>
              <h3 className="member-name">Managing Director</h3>
              <p className="member-title">Founder & CEO</p>
            </div>

            <div className="team-member">
              <div className="member-photo">
                <img src="/Director.jpg" alt="Director" className="member-img" />
              </div>
              <h3 className="member-name">Director</h3>
              <p className="member-title">Founder & CEO</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Founders;

import Image from 'next/image';

export default function CV() {
  return (
    <div className="cv-wrapper">
      <div className="cv-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="profile-section">
            <div className="profile-img-container">
              <Image 
                src="/Portfolio_123-/profile.png" 
                alt="Md. Al Mamun" 
                width={160} 
                height={160}
                style={{ objectPosition: 'top center', objectFit: 'cover' }}
                priority
              />
            </div>
            <h1 className="profile-name">MD. AL MAMUN</h1>
            <div className="profile-title">Sales Manager</div>
          </div>

          <div className="section fade-in">
            <h2 className="section-title">Contact</h2>
            <div className="contact-info">
              <div className="contact-item group">
                <div className="icon-box">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div>
                  <span className="label">Phone</span>
                  01912407688<br/>01917296907
                </div>
              </div>
              <div className="contact-item group">
                <div className="icon-box">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <span className="label">Email</span>
                  al.mamungreen@gmail.com
                </div>
              </div>
              <div className="contact-item group">
                <div className="icon-box">
                  <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <span className="label">Address</span>
                  25 No Ward, Rupatoli Gasturbine Road, BCC<br/>
                  Barishal Sadar, Barishal- 8207
                </div>
              </div>
            </div>
          </div>

          <div className="section fade-in delay-1">
            <h2 className="section-title">Personal Details</h2>
            <table className="personal-table">
              <tbody>
                <tr><td>Father</td><td>Md. Ausuf Munshi</td></tr>
                <tr><td>Mother</td><td>Mrs. Foreda Begum</td></tr>
                <tr><td>DOB</td><td>January 7, 1985</td></tr>
                <tr><td>Gender</td><td>Male</td></tr>
                <tr><td>Marital Status</td><td>Married</td></tr>
                <tr><td>Nationality</td><td>Bangladeshi</td></tr>
                <tr><td>National ID</td><td>069512528244</td></tr>
                <tr><td>Religion</td><td>Islam</td></tr>
              </tbody>
            </table>
          </div>

          <div className="section fade-in delay-2">
            <h2 className="section-title">Language</h2>
            <div className="skill-item">
              <div className="skill-name"><span>Bangla</span><span>Native</span></div>
              <div className="skill-bar"><div className="skill-progress" style={{width: '100%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name"><span>English</span><span>Professional</span></div>
              <div className="skill-bar"><div className="skill-progress" style={{width: '85%'}}></div></div>
            </div>
            <div className="skill-item">
              <div className="skill-name"><span>Korean</span><span>Conversational</span></div>
              <div className="skill-bar"><div className="skill-progress" style={{width: '60%'}}></div></div>
            </div>
          </div>

        </aside>

        {/* Main Content */}
        <main className="main-content">
          
          <div className="section animate-slide-up">
            <h2 className="section-title main">Career Objective</h2>
            <p className="text-block">
              Seeking a challenging and rewarding position in a dynamic organization where I can leverage my 12+ years of extensive experience in sales, marketing, and business development. Dedicated to driving continuous growth, exceeding revenue targets, and building strong distribution networks while adapting to competitive market trends.
            </p>
          </div>

          <div className="section animate-slide-up delay-1">
            <h2 className="section-title main">Professional Experience (12+ Years)</h2>
            
            <div className="timeline-item interactive">
              <span className="timeline-date">February 1, 2024 – Present</span>
              <h3 className="timeline-title">Regional Sales Manager (Rajshahi & Rangpur)</h3>
              <div className="timeline-subtitle">Aksid Corporation Ltd.</div>
              <div className="meta-info">Location: 12th Floor, Rupayan Shopping Square, Plot: C-2, Block: G, Bashundhara R/A 1229, Dhaka, Bangladesh.</div>
            </div>

            <div className="timeline-item interactive">
              <span className="timeline-date">October 15, 2020 – January 1, 2024</span>
              <h3 className="timeline-title">Sales Manager (Khulna & Barishal Division)</h3>
              <div className="timeline-subtitle">Ducon Construction Chemicals Industries Ltd.</div>
              <div className="meta-info">Location: 100, Golan Bazar Kaligonj, Gazipur</div>
              <ul className="timeline-details">
                <li>Spearhead the entire sales operations across Khulna and Barishal divisions, consistently achieving and exceeding monthly and annual revenue targets.</li>
                <li>Develop and execute localized strategic business plans to expand market share and increase product visibility in the construction chemicals sector.</li>
                <li>Identify, negotiate, and onboard new distributors and dealers, strengthening the supply chain and regional distribution network.</li>
                <li>Lead, mentor, and monitor a dedicated sales team, conducting regular training sessions to enhance their product knowledge and selling skills.</li>
                <li>Analyze market trends, competitor activities, and pricing strategies to optimize sales operations and ensure maximum profitability.</li>
              </ul>
            </div>

            <div className="timeline-item interactive">
              <span className="timeline-date">July 15, 2019 – May 2020</span>
              <h3 className="timeline-title">ICMO (Inventory & Cash Management Officer)</h3>
              <div className="timeline-subtitle">ACI Logistics Ltd.</div>
              <div className="meta-info">Department: Sales, Marketing and Inventory Cash management</div>
              <ul className="timeline-details">
                <li>Supervised overall retail sales operations, ensuring smooth day-to-day transactions and excellent customer satisfaction.</li>
                <li>Managed store inventory efficiently, ensuring optimal stock levels to prevent stock-outs while minimizing wastage of perishable goods.</li>
                <li>Handled daily cash management, including accurate cash reconciliation, ledger maintenance, and secure bank deposits.</li>
                <li>Coordinated seamlessly with the central supply chain warehouse to maintain a consistent flow of products to the outlet.</li>
              </ul>
            </div>

            <div className="timeline-item interactive">
              <span className="timeline-date">December 1, 2016 – June 30, 2019</span>
              <h3 className="timeline-title">ASM (Area Sales Manager)</h3>
              <div className="timeline-subtitle">Matador Group</div>
              <div className="meta-info">Location: Dhaka, Azimpur. Dhaka -1205</div>
              <ul className="timeline-details">
                <li>Directed territory-wise sales operations, ensuring steady growth and achievement of Key Performance Indicators (KPIs).</li>
                <li>Conducted extensive field visits to assess market potential, resolve distributor grievances, and monitor secondary sales performance.</li>
                <li>Implemented localized promotional activities and trade marketing strategies to boost product off-take from retail outlets.</li>
                <li>Managed and reviewed the performance of Territory Sales Officers (TSOs) and Medical Promotion Officers.</li>
              </ul>
            </div>

            <div className="timeline-item interactive">
              <span className="timeline-date">January 1, 2014 – October 31, 2016</span>
              <h3 className="timeline-title">TSO (Territory Sales Officer)</h3>
              <div className="timeline-subtitle">Padma Oil Company Limited</div>
              <div className="meta-info">Division: Chemical & oil division | Dept: Sales, Marketing & Promoting</div>
              <ul className="timeline-details">
                <li>Promoted and sold industrial chemicals and oil products to commercial clients and large-scale industries.</li>
                <li>Maintained active relationships with assigned dealers to ensure quick order processing and timely delivery.</li>
                <li>Tracked daily sales reports, collected market intelligence, and submitted regular feedback to upper management.</li>
              </ul>
            </div>
          </div>

          <div className="section animate-slide-up delay-2">
            <h2 className="section-title main">Education</h2>
            <div className="grid-layout">
              <div className="academic-item interactive card">
                <h3 className="academic-title">M.S.S in Economics</h3>
                <div className="academic-meta">National University • Second Class • 2011</div>
              </div>
              <div className="academic-item interactive card">
                <h3 className="academic-title">B.S.S Honors in Economics</h3>
                <div className="academic-meta">National University • Second Class • 2010</div>
              </div>
              <div className="academic-item interactive card">
                <h3 className="academic-title">HSC in Humanities</h3>
                <div className="academic-meta">Govt. Sayed Hatem Ali College, Barishal • CGPA: 2.4/5.0 • 2006</div>
              </div>
              <div className="academic-item interactive card">
                <h3 className="academic-title">SSC in Weaving Technology</h3>
                <div className="academic-meta">Textile Institute Borguna • CGPA: 3.27/5.0 • 2002</div>
              </div>
            </div>
          </div>

          <div className="section animate-slide-up delay-3">
            <h2 className="section-title main">Professional Training</h2>
            <div className="timeline-item interactive">
              <span className="timeline-date">2018 (6 Months)</span>
              <h3 className="timeline-title">Computer Operation</h3>
              <div className="timeline-subtitle">Technical Training Center, Bhola</div>
              <div className="timeline-details">MS Word, MS Excel, PowerPoint, Office Automation, Photoshop, SAP Operation, ICOM Management, Database.</div>
            </div>
            <div className="timeline-item interactive" style={{marginBottom: 0}}>
              <span className="timeline-date">2018 (18 Months)</span>
              <h3 className="timeline-title">Diploma in Computer Science & Application (DCSA)</h3>
              <div className="timeline-subtitle">Bangladesh Open University, Barishal</div>
              <div className="timeline-details">Operating System, Computer Basics, Database Management, Visual Program, Digital System and Computer, E-Network, Micro Computer Troubleshooting, C Program, Organization.</div>
            </div>
          </div>

          <div className="section animate-slide-up delay-4">
            <h2 className="section-title main">References</h2>
            <div className="reference-grid">
              <div className="reference-card interactive">
                <div className="ref-name">Md. Sohidul Islam Mollik</div>
                <div className="ref-designation">Chief Admin</div>
                <div className="ref-org">Bangladesh Petroleum Corporation (BPC)</div>
                <div className="ref-contact">
                  <div><span className="icon">📍</span> Chattogram</div>
                  <div><span className="icon">📞</span> 01777703486</div>
                  <div><span className="icon">✉️</span> bpctc19@gmail.com</div>
                </div>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}

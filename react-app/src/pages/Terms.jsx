import React from 'react';
import './Legal.css';

const Terms = () => {
  return (
    <div className="container">
      <div className="legal-container">
        <div className="legal-header">
          <h1>Terms and Conditions</h1>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
        </div>
        
        <div className="legal-content">
          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing our website, you agree to be bound by these Terms and Conditions and agree that you are 
            responsible for the agreement with any applicable local laws. If you disagree with any of these terms, 
            you are prohibited from accessing this site.
          </p>

          <h2>2. Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials on Healthify Haat's website for 
            personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
          </p>

          <h2>3. Disclaimer</h2>
          <p>
            All the materials on Healthify Haat's website are provided "as is". Healthify Haat makes no warranties, 
            may it be expressed or implied, therefore negates all other warranties. Furthermore, Healthify Haat does 
            not make any representations concerning the accuracy or reliability of the use of the materials on its website.
          </p>

          <h2>4. Limitations</h2>
          <p>
            Healthify Haat or its suppliers will not be hold accountable for any damages that will arise with the use or 
            inability to use the materials on Healthify Haat's website, even if Healthify Haat or an authorize representative 
            of this website has been notified, orally or written, of the possibility of such damage.
          </p>

          <h2>5. Revisions and Errata</h2>
          <p>
            The materials appearing on Healthify Haat's website may include technical, typographical, or photographic errors. 
            Healthify Haat will not promise that any of the materials in this website are accurate, complete, or current.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;

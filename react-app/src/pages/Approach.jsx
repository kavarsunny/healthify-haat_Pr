import React from 'react';
import { Leaf, Users, BookOpen, HandHeart, Presentation, PackageOpen, Heart, Quote } from 'lucide-react';
import './Approach.css';

const Approach = () => {
  return (
    <div id="approach" className="approach-container">
      {/* Hero Section */}
      <section className="approach-hero container">
        <div className="approach-hero-content">
          <div className="approach-subtitle">
            <span className="text-accent uppercase font-bold tracking-wider">OUR APPROACH</span>
            <Leaf size={20} className="text-primary" />
          </div>
          <h1 className="h1 mt-2">
             <span className="text-primary">We Work at</span><br />
             <span className="text-accent">Ground Level</span>
          </h1>
          <h2 className="h3 mt-2 text-primary">With Farmers. For Consumers. Together.</h2>
          
          <p className="mt-4 text-muted">
            We work closely with farmers at every step - from knowing their challenges to supporting natural and sustainable farming practices. By building strong relationships and understanding their needs, we help them grow better and live with dignity.
          </p>
          <p className="mt-2 text-muted">
            At the same time, we empower consumers with the right knowledge and access to truly chemical-free products, ensuring transparency, trust, and better health for every family.
          </p>
        </div>
        
        <div className="approach-hero-visual">
           <div className="approach-main-img">
             <img src="/image/image-copy-4.png" alt="Farmer and rep" />
           </div>
           
           <div className="floating-cards">
             <div className="floating-card bg-green-light">
               <div className="f-icon-wrap bg-primary">
                 <Leaf size={20} color="white" />
               </div>
               <div>
                 <h4 className="text-primary font-bold">Supporting Farmers</h4>
                 <p className="text-xs text-muted">We guide and support farmers in adopting natural, chemical-free and sustainable farming.</p>
               </div>
             </div>

             <div className="floating-card bg-orange-light">
               <div className="f-icon-wrap bg-accent">
                 <Users size={20} color="white" />
               </div>
               <div>
                 <h4 className="text-accent font-bold">Building Trust</h4>
                 <p className="text-xs text-muted">We ensure transparency in every process so consumers know exactly where their food comes from.</p>
               </div>
             </div>

             <div className="floating-card bg-green-light">
               <div className="f-icon-wrap bg-primary">
                 <BookOpen size={20} color="white" />
               </div>
               <div>
                 <h4 className="text-primary font-bold">Empowering Consumers</h4>
                 <p className="text-xs text-muted">We provide knowledge, awareness and access to real, chemical-free products for a healthier life.</p>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="steps-section container">
        <div className="step-card">
           <img src="/image/image-copy-5.png" alt="Understanding Farmers" className="step-img" />
           <div className="step-icon">
             <HandHeart size={24} color="white" />
           </div>
           <h3 className="text-primary mt-2">Understanding Farmers</h3>
           <p className="text-sm text-muted">We listen, learn and understand the real needs and challenges of farmers.</p>
        </div>

        <div className="step-card">
           <img src="/image/image-copy-8.png" alt="Training & Guidance" className="step-img" />
           <div className="step-icon">
             <Presentation size={24} color="white" />
           </div>
           <h3 className="text-primary mt-2">Training & Guidance</h3>
           <p className="text-sm text-muted">We provide knowledge and resources for natural and sustainable farming.</p>
        </div>

        <div className="step-card">
           <img src="/image/image-copy-7.png" alt="Bringing Goodness" className="step-img" />
           <div className="step-icon">
             <PackageOpen size={24} color="white" />
           </div>
           <h3 className="text-primary mt-2">Bringing Goodness to You</h3>
           <p className="text-sm text-muted">We connect healthy, chemical-free produce from farms to your homes.</p>
        </div>

        <div className="step-card">
           <img src="/image/image-copy-6.png" alt="Healthier Families" className="step-img" />
           <div className="step-icon">
             <Heart size={24} color="white" />
           </div>
           <h3 className="text-primary mt-2">Healthier Families</h3>
           <p className="text-sm text-muted">We help families make better food choices for a healthier tomorrow.</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mt-12 mb-12">
        <div className="stats-banner">
           <div className="stats-quote">
              <Quote size={40} className="text-primary opacity-20 flex-shrink-0" />
              <p className="text-lg font-bold text-muted ml-4 leading-relaxed">
                From the soil to your table,<br/>
                we build the bridge of trust and care.
              </p>
           </div>
           
           <div className="stats-items">
              <div className="stat-item">
                <div className="stat-icon-wrap">
                   <Users size={32} className="text-primary" />
                </div>
                <div>
                   <h3 className="text-primary h3">100+</h3>
                   <p className="text-sm font-bold text-dark">Farmers Connected</p>
                   <p className="text-xs text-muted">Partnering with dedicated farmers across India.</p>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon-wrap">
                   <Leaf size={32} className="text-primary" />
                </div>
                <div>
                   <h3 className="text-primary h3">Growing Together</h3>
                   <p className="text-xs text-muted mt-1">Creating a sustainable and healthy future for all.</p>
                </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Approach;

import React from "react";
import "./About.css"
import aboutImage from '../../assets/images/about.jpg'; // ✅ Import image properly

function AboutUs() {
  return (
    <div className="about-container">
      {/* <h1>About MovieFlex</h1> */}
      
      <div className="about-image">
        <img src={aboutImage} alt="About MovieFlex"/>

      </div>
      
      <div className="about-text">
         <p><strong>MovieFlex</strong> is your ultimate destination for exploring the latest movie trailers, reviews, and top-rated films. Whether you're a fan of action-packed blockbusters or indie gems, MovieFlex offers a seamless experience to search, preview, and stay updated with your favorite films.</p>
          <p>Our mission is to bring film lovers closer to the content they crave by providing an intuitive platform with powerful search tools and real-time updates. Join our community and experience the world of movies like never before!</p>
      </div>
    </div>
    
  );
}

export default AboutUs;

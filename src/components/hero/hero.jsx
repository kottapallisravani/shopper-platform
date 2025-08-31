import React from "react";
import './hero.css'
import hand_icon from '../assets/hand_icon.png'
import arrow_icon from '../assets/arrow.png'
import hero_image from '../assets/hero_image.png'
const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>

      <div style={{ display: "inline-block" }}>
        <div className="hero-hand-icon">
            <p>new</p>
            <img src={hand_icon} alt="" />
        </div>
      <p>Collections <br />
      for&nbsp;Everyone</p>

      </div>
      <div className="hero-latest-btn">
  <div>Latest Collection </div>
</div>
      </div>
      <div className="hero-right">
        <img src={hero_image} alt="" />
      </div>
    </div>
  
  );
};

export default Hero;

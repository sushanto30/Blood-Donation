import React from 'react';
 
import Slider from './Banner/Slider';
import UrgentRequests from './UrgentRequests/UrgentRequests';
import TopBadgeDonors from './TopBadgeDonors/TopBadgeDonors';
import ContactUs from './ContactUs/ContactUs';

const Home = () => {
    return (
        <div>
              <Slider></Slider>
              <UrgentRequests></UrgentRequests>
              <ContactUs></ContactUs>
              <TopBadgeDonors></TopBadgeDonors>
        </div>
    );
};

export default Home;
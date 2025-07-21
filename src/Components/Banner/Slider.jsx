import React from 'react';
// import Swiper from 'swiper';
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import Banner1 from './Banner1';
import Banner2 from './banner2';

const Slider = () => {
    return (
        <div className='mt-10 '>
            <Swiper className="mySwiper"
            loop={true}
            >
                <SwiperSlide> 
                    <Banner1></Banner1>
                </SwiperSlide>
                <SwiperSlide> 
                    <Banner2></Banner2>
                </SwiperSlide>
                 
            </Swiper>
        </div>
    );
};

export default Slider;
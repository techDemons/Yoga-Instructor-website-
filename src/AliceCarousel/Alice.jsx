import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { AliceDatas } from './AliceData';




export const Carousel = () => {
    const items = AliceDatas.map((items)=>{
        return(
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-25'>
            <div className='h-full w-full flex justify-center'>
                <img className='rounded-2xl hover:border border-black' src={items.img}  alt="img-not-found" />
            </div>
            <div className='text-justify sm:ml-10 sm:mt-5 sm:text-sm lg:text-xl mr-10 lg:mr-25'>
                 <p>{items.review}</p>
            </div>
       
        </div>)
    })
    return(

    <AliceCarousel
        items={items}
        disableButtonsControls
        autoPlay
        autoPlayInterval={1000}
        infinite
        />
    )
       
};
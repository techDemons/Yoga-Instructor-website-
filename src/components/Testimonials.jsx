import React from "react";
import { Carousel } from "../AliceCarousel/Alice";

const Testimonials = () => {
  return (
    <section className="relative mx-auto max-w-full ">
      <div>
        <div className="flex flex-col items-center sm:mt-13 md:mt-20">
          <h1 className="text-4xl lg:7xl font-bold text-center">What Our Client Says?</h1>
          <div className="h-1 w-32 flex   bg-amber-300"></div>
        </div>

        <div className="pb-25">
          <Carousel />
        </div>
      </div>

      <div className="relative bg-white px-15 mb-20">
        <div className="relative bg-amber-500 m-10 rounded-3xl p-18">

            <div className="flex justify-center mb-5">
                <h1 className="font-bold md:text-5xl">Book Our Free Demo Session Now!</h1>
            </div>
            <div className="leading-relaxed sm:md-5 md:m-8 md:text-xl">
                <p>Experience the transformative power of yoga with a free demo session at Dr. Manisha's Yoga Institute. Fill out the form to book your spot and get a taste of our courses with our experienced yoga teachers. Start your journey towards a healthier mind and body today.</p>
            </div>
            <div className="flex justify-center m-10">
                <button className="bg-white rounded-2xl text-black px-2 py-2 md:px-5 md:py-3 cursor-pointer hover:bg-gray-200  ">Book now</button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

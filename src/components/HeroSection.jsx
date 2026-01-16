import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { GiThreeLeaves } from "react-icons/gi";
const HeroSection = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-18">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
              Dr. Nikhil Yoga Institute
            </h1>

            <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-600 max-w-xl">
              Find peace in every breath, strength in every posture, and
              stillness in every movement through the practice of yoga.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="group flex items-center gap-3 bg-amber-400 hover:bg-amber-300 text-black font-medium px-6 py-3 rounded-xl transition-all duration-300 shadow-md">
                Enroll Now
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="flex items-center bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 font-medium px-6 py-3 rounded-xl transition-all duration-300 shadow-sm">
                Speak to Trainer
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end lg:my-10">
            <img
              src="https://www.drmanishasyogainstitute.com/img/hero_yoga.e1a01226.png"
              alt="Yoga Practice"
              className="w-full max-w-md md:max-w-sm lg:max-w-lg object-contain"
            />
          </div>
        </div>
      </div>


      <div className="py-19 lg:py-25 z-10 grid grid-cols-1 lg:grid-cols-2 gap-6 mx-auto bg-gray-900 max-w-8xl">
        <div className="flex flex-wrap  items-center p-1">
          <div className="mt-8 text-justify lg:text-justify py-15 px-10 lg:px-15">
            <h2 className="text-amber-500 font-bold text-xl sm:text-3xl md:text-5xl">
              Dr.Nikhil Yoga Institute
            </h2>
          </div>
          <div className="px-10 lg:px-15">
            <p className="text-gray-500 hover:text-white text-justify">
              Welcome to our healing center, where we offer a variety of
              therapies under one roof, including Ayurveda, yoga, meditation &
              pranayama, nutrition, chiropractic care, acupuncture, massage, and
              more. Our experienced practitioners collaborate to create
              personalized treatment plans tailored to your unique needs and
              goals. Whether you are seeking to relieve pain, manage stress, or
              improve your overall well-being, our holistic approach can help
              you achieve optimal health. Visit us today and experience the
              transformative power of these healing therapies!
            </p>
          </div>
          <button className="group flex items-center text-gray-400 px-5 lg:px-8 py-1 lg:py-2 rounded-full border border-yellow-300 ml-12 mt-10 transition-all duration-300 hover:bg-gray-700 hover:text-white">
            About us <FaChevronRight className="ml-2 flex group-hover:translate-x-2"/>
          </button>
        </div>
        <div className="flex flex-col text-justify p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 p-6">
            <div>
              <div>
                <GiThreeLeaves className="text-green-400 size-6"/>
              </div>
              <div>
                <h3 className="font-semibold text-amber-500">Ayurveda</h3>
              </div>
              <div>
                <p className="text-sm text-gray-500 hover:text-white leading-relaxed">
                  Ayurveda is an ancient system of natural healing that offers
                  personalized, holistic care for the body, mind, and spirit,
                  restoring balance and promoting optimal health and well-being.
                </p>
              </div>
            </div>

            <div>
              <div>
                <GiThreeLeaves className="text-green-400 size-6"/>
              </div>
              <div>
                <h3 className="font-semibold text-amber-500">Ayurveda</h3>
              </div>
              <div>
                <p className="text-sm leading-relaxed text-gray-500 hover:text-white">
                  Ayurveda is an ancient system of natural healing that offers
                  personalized, holistic care for the body, mind, and spirit,
                  restoring balance and promoting optimal health and well-being.
                </p>
              </div>
            </div>
            <div>
              <div>
                <GiThreeLeaves className="text-green-400 size-6"/>
              </div>
              <div>
                <h3 className="font-semibold text-amber-500">Ayurveda</h3>
              </div>
              <div>
                <p className="text-sm leading-relaxed text-gray-500 hover:text-white">
                  Ayurveda is an ancient system of natural healing that offers
                  personalized, holistic care for the body, mind, and spirit,
                  restoring balance and promoting optimal health and well-being.
                </p>
              </div>
            </div>
            <div>
              <div>
                <GiThreeLeaves className="text-green-500 size-6"/>
              </div>
              <div>
                <h3 className="font-semibold text-amber-500">Ayurveda</h3>
              </div>
              <div>
                <p className="text-sm leading-relaxed text-gray-500 hover:text-white">
                  Ayurveda is an ancient system of natural healing that offers
                  personalized, holistic care for the body, mind, and spirit,
                  restoring balance and promoting optimal health and well-being.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

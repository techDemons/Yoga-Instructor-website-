import React from 'react'
import { MdOutlineArrowCircleRight } from "react-icons/md";

const OurCourses = () => {
  return (
    <section className='relative max-w-full'>
        <div className='h-full bg-gray-200 mx-auto'>
            <div className='flex justify-center'>
                <div className='mt-15 '>
                   <h2 className='text-4xl lg:text-6xl font-bold text-black text-center'>Our Courses</h2>
                    <div className='h-1 w-35 bg-black mt-5 rounded-2xl'></div>
                </div>
            </div>
                <div className='relative flex flex-wrap mx-auto pb-20'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-15 pr-10'>
                        <div className='flex flex-col mt-10 ml-20 sm:mr-25 md:ml-30  text-center border border-black rounded-xl'>
                            <div className='flex rounded-t-xl bg-amber-500 px-3 py-3'>
                                <h3 className='capitalize text-xl md-text-3xl lg:font-extrabold text-white'>Government affiliated courses</h3>
                            </div>
                            <div className='flex flex-wrap px-1 py-3'>
                                <div ><h4 className='capitalize md:text-xl font-semibold px-2'>Yoga instructor course</h4></div>
                                    <div className='mt-2'>
                                        <p className='opacity-70 px-2 text-justify'>Government-Affiliated Yoga Instructor Training for Holistic Wellness and Accreditation.
                                        </p>
                                    </div>
                                    <div>
                                        <button className='cursor-pointer flex gap-1 items-center font-extrabold text-amber-400 px-3 p-1'>Learn more <MdOutlineArrowCircleRight/></button>
                                    </div>
                            </div>
                        </div>
                        <div className='flex flex-col mt-10 ml-20 sm:mr-25 text-center border border-black rounded-xl'>
                            <div className='flex rounded-t-xl bg-amber-500 px-3 py-3'>
                                <h3 className='capitalize text-xl md-text-3xl lg:font-extrabold text-white'>Government affiliated courses</h3>
                            </div>
                            <div className='flex flex-wrap px-1 py-3'>
                                <div ><h4 className='capitalize md:text-xl font-semibold px-2'>Yoga instructor course</h4></div>
                                    <div className='mt-2'>
                                        <p className='opacity-70 px-2 text-justify'>Government-Affiliated Yoga Instructor Training for Holistic Wellness and Accreditation.
                                        </p>
                                    </div>
                                    <div>
                                        <button className='cursor-pointer flex gap-1 items-center font-extrabold text-amber-400 px-3 p-1'>Learn more <MdOutlineArrowCircleRight/></button>
                                    </div>
                            </div>
                        </div>
                        <div className='flex flex-col mt-10 ml-20 sm:mr-25  md:ml-30 text-center border border-black rounded-xl'>
                            <div className='flex rounded-t-xl bg-amber-500 px-3 py-3'>
                                <h3 className='capitalize text-xl md-text-3xl lg:font-extrabold text-white'>Government affiliated courses</h3>
                            </div>
                            <div className='flex flex-wrap px-1 py-3'>
                                <div ><h4 className='capitalize md:text-xl font-semibold px-2'>Yoga instructor course</h4></div>
                                    <div className='mt-2'>
                                        <p className='opacity-70 px-2 text-justify'>Government-Affiliated Yoga Instructor Training for Holistic Wellness and Accreditation.
                                        </p>
                                    </div>
                                    <div>
                                        <button className='cursor-pointer flex gap-1 items-center font-extrabold text-amber-400 px-3 p-1'>Learn more <MdOutlineArrowCircleRight/></button>
                                    </div>
                            </div>
                        </div>
                        <div className='flex flex-col mt-10 ml-20 sm:mr-25 text-center border border-black rounded-xl'>
                            <div className='flex rounded-t-xl bg-amber-500 px-3 py-3'>
                                <h3 className='capitalize text-xl md-text-3xl lg:font-extrabold text-white'>Government affiliated courses</h3>
                            </div>
                            <div className='flex flex-wrap px-1 py-3'>
                                <div ><h4 className='capitalize md:text-xl font-semibold px-2'>Yoga instructor course</h4></div>
                                    <div className='mt-2'>
                                        <p className='opacity-70 px-2 text-justify'>Government-Affiliated Yoga Instructor Training for Holistic Wellness and Accreditation.
                                        </p>
                                    </div>
                                    <div>
                                        <button className='cursor-pointer flex gap-1 items-center font-extrabold text-amber-400 px-3 p-1'>Learn more <MdOutlineArrowCircleRight/></button>
                                    </div>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    </section>

  )
}

export default OurCourses
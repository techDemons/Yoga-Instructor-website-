import React from 'react'

const AboutUs = () => {
  return (
    <section className='relative max-w-7xl'>
        <div className='mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mt-22 ml-20 lg-35 space-y-15 pb-15'>
            <div className='grid grid-cols-2 gap-7 md:gap-9 pr-7 md:px-10'>
                <div><img className='h-65 md:h-100  object-cover rounded-3xl' src="https://www.drmanishasyogainstitute.com/img/why-exercise1.2009dc1f.jpg" alt="" /></div>
                <div className='mt-10'><img className='h-65 md:h-100 object-cover rounded-3xl' src="https://www.drmanishasyogainstitute.com/img/why-exercise2.66557e11.jpg" alt="" /></div>
            </div>
            <div className="text-justify mr-10">
                <div className='text-2xl md:text-5xl lg:text-7xl'><h1 className='text-amber-400 font-semibold'>Why choose us?</h1></div>
                <div className='h-1 w-32 bg-amber-500 rounded-2xl mt-8'></div>
                <div><h3 className='pt-8 text-black text-2xl md:text-3xl font-semibold'>We Make Our customers happy by giving Best services.</h3></div>
                <div className='mt-7 leading-relaxed opacity-70'><p>Transform your mind, body, and spirit with our expert yoga instruction. Our personalized approach and state-of-the-art facilities provide the best yoga experience possible. Choose us to improve your well-being today.</p></div>
                <div className='mt-9  '>
                    <button className='capitalize cursor-pointer border border-gray-400 rounded-2xl px-4 py-2 hover:bg-gray-100'>See how we work</button>
                </div>
            </div>
        </div>
    </section>
  )
}

export default AboutUs
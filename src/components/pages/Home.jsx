import React from 'react'
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { FaPlus } from "react-icons/fa6";

export default function Home() {
  let items = [
    {
      id: 1,
      plus: 40000,
      title: 'Happy Families'
    },
    {
      id: 1,
      plus: 45,
      title: 'Projects'
    },
    {
      id: 1,
      plus: '4Cr',
      title: 'sqft. developed'
    },
    {
      id: 1,
      plus: 29,
      title: 'Years of Experience'
    }
  ]


  return (
    <>
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2000 }}
        loop={true}
      >
        <SwiperSlide><img src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/slider/Neopolis_New_Banner_2026_s.jpg-1785407444.jpeg" alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/slider/MB_New_Banner_2026.jpg-1785406199.jpeg" alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/slider/NRI_New_Banner_2026.jpg-1785407633.jpeg" alt="" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/slider/Heritage_New_Banner_2026.jpg-1785406694.jpeg" alt="" />
        </SwiperSlide>
        ...
      </Swiper>
      <section className='w-full'>
        <div className='max-w-[1066px] mx-auto text-center px-[22px] py-20'>
          <h1 className='text-[#E94B08] font-bold text-xl uppercase mb-10'>About</h1>
          <h2 className='text-5xl text-[#606060]'>Crafting Legacies Since 1996</h2>
          <h2 className='text-[44px] text-[#646464] mb-7'>Over three decades of building trust & future for your generations</h2>
          <p className='text-[22px]'>we provide more than just homes, we create the foundation for your family’s future. With 45+ landmark projects across Rajasthan, our commitment to quality ensures that your investment today becomes a cherished legacy for generations to come.</p>
          <button className='bg-black text-white text-xl py-[15px] px-6 rounded mt-10'>Discover Our Journy</button>
        </div>
      </section>
      <section className='w-full'>
        <div className='max-w-[1270px] mx-auto grid grid-cols-4 p-10 mb-5'>
          <div className='text-center border-r border-red-500'>
            <h1 className='flex items-center text-[70px]'>40,000 <FaPlus className='text-3xl text-red-500' /></h1>
            <p className='text-3xl'>Happy Families</p>
          </div>
          <div className='text-center border-r border-red-500'>
            <h1 className='flex items-center text-[70px] pl-20'>45 <FaPlus className='text-3xl text-red-500' /></h1>
            <p className='text-3xl'>Projects</p>
          </div>
          <div className='text-center border-r border-red-500'>
            <h1 className='flex items-center text-[70px] pl-15'>4Cr <FaPlus className='text-3xl text-red-500' /></h1>
            <p className='text-3xl'>sqft. developed</p>
          </div>
          <div className='text-center border-r border-red-500'>
            <h1 className='flex items-center text-[70px] pl-10'>29 <FaPlus className='text-3xl text-red-500' /></h1>
            <p className='text-3xl'>Years of Experience</p>
          </div>
        </div>
      </section>

      <section className='w-full mt-20'>
        <h2 className='text-center text-5xl text-[#606060] py-3'>Iconic</h2>
        <h3 className='text-center text-5xl text-[#797979] mb-15'>MasterPrice</h3>
        <div className='mb-10'>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={1}
            slidesPerView={2}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            loop={true}
          >
            <SwiperSlide>
              <img className='p-5' src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/Neopolis_New_Banner_2026.jpg-1785408897.jpeg" alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img className='p-5' src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/NRI_Project_banner-1773467435.svg" alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img className='p-5' src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/Agri_park_Project_banner-1773467486.svg" alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img className='p-5' src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/MB_New_Banner_2026.jpg_(1)-1785408560.jpeg" alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img className='p-5' src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/Heritage_New_Banner_2026.jpg_(1)-1785409187.jpeg" alt="" />
            </SwiperSlide>
            ...
          </Swiper>
        </div>
        <button className='bg-black text-center text-white py-4 px-7 rounded ml-[45%]'>
          View All Projects
        </button>
      </section>
      <section className='w-full'>
        <div className='w-full p-15'>
          <figure>
            <img className='p-5 w-[100%]' src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/8cf8b34a-d3f9-4d2f-a21a-a40f8e3f85cc-1774344788.png" alt="" />
          </figure>
          <figure className='w-full'>
            <img className='p-5 w-[100%]' src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/efa9de12-8eb7-4ec3-b72a-f832e6a4ae4a-1773820104.svg" alt="" />
          </figure>
        </div>
      </section>
      {/* Award section */}
      <section className='w-full p-20 bg-[#F6F6F6]'>
        <h5 className='text-center text-red-600 text-xl font-medium leading-[110%] uppercase'>Awards & recognitions</h5>
        <h2 className="font-playfair text-center font-medium text-[22px] md:text-[38px] lg:text-[44px] leading-[130%] tracking-[-1.1px] mt-5">
          Stories Beyond
        </h2>
        <h2 className="text-center text-[22px] md:text-[38px] lg:text-responsive-44 leading-[130%] tracking-[-1.1%] font-light">
          Structures
        </h2>
        <p className="w-[700px] mx-auto pt-10 text-center text-sm md:text-lg lg:text-responsive-18 text-gray-600 leading-[140%] tracking-[-1.1%]">
          Our commitment to quality and innovation has been recognized by leading
          industry bodies and publications across the nation.
        </p>

        <div className='grid grid-cols-3 gap-5 mt-10'>
          <div>
            <figure>
              <img src="https://d3qnldyv492i08.cloudfront.net/Award_09-1761903279.jpg" alt="" />
            </figure>
            <div className="blog-content flex flex-col place-items-start gap-2 pt-3 lg:pt-6">
              <h5 className="text-[15px] md:text-lg lg:text-lg font-bold uppercase text-gray-700">
                ET Realty recognition
              </h5>
              <div className="h-[1px] lg:h-[1.7px] w-9 lg:w-1/12 bg-orange-600 line " />
              <h3 className="text-base md:text-[22px] lg:text-xl font-bold text-gray-600 leading-[130%] my-1 text-justify">
                Best Realty Brands (2024) by ET Realty
              </h3>
              <div className="flex-between relative w-full text-gray-600 text-xs leading-[130%] mb-2">
                <p>Mar 2024</p>
                <p>Jodhpur</p>
              </div>
              <p className="text-sm md:text-base lg:text-base text-gray-600  leading-[130%] w-full pr-2 text-justify">
                Ashapurna Buildcon was honored as the Best Realty Brand of 2024 by ET
                Realty, validating years of excellence.
              </p>
            </div>
          </div>

          <div>
            <figure>
              <img src="https://d3qnldyv492i08.cloudfront.net/Award_06-1761905048.jpg" alt="" />
            </figure>
            <div className="blog-content flex flex-col place-items-start gap-2 pt-3 lg:pt-6">
              <h5 className="text-[15px] md:text-lg lg:text-lg font-bold uppercase text-gray-700">
                Credai
              </h5>
              <div className="h-[1px] lg:h-[1.7px] w-9 lg:w-1/12 bg-orange-600 line " />
              <h3 className="text-base md:text-[22px] lg:text-xl font-bold text-gray-600 leading-[130%] my-1 text-justify">
                Best Stall Award at CREDAI Jaipur 2025
              </h3>
              <div className="flex-between relative w-full text-gray-600 text-xs leading-[130%] mb-2">
                <p>Mar 2021-23</p>
                <p>Jaipur</p>
              </div>
              <p className="text-sm md:text-base lg:text-base text-gray-600  leading-[130%] w-full pr-2 text-justify">
                Ashapurna received exceptional footfall and recognition with the Best
                Stall Award, marking a strong entry in Jaipur.
              </p>
            </div>
          </div>
          <div>
            <figure>
              <img src="https://d3qnldyv492i08.cloudfront.net/Award_01-1761912161.jpg" alt="" />
            </figure>
            <div className="blog-content flex flex-col place-items-start gap-2 pt-3 lg:pt-6">
              <h5 className="text-[15px] md:text-lg lg:text-lg font-bold uppercase text-gray-700">
                Dainik Bhaskar
              </h5>
              <div className="h-[1px] lg:h-[1.7px] w-9 lg:w-1/12 bg-orange-600 line " />
              <h3 className="text-base md:text-[22px] lg:text-xl font-bold text-gray-600 leading-[130%] my-1 text-justify">
                Real estate excellence award 2025
              </h3>
              <div className="flex-between relative w-full text-gray-600 text-xs leading-[130%] mb-2">
                <p>Aug 29, 2025</p>
                <p>Jodhpur</p>
              </div>
              <p className="text-sm md:text-base lg:text-base text-gray-600  leading-[130%] w-full pr-2 text-justify">
                Ashapurna Buildcon has been honored as the Most Trusted Real Estate Brand of
                the Year, recognizing its commitment to quality, transparency, and
                consistently delivering on its promises.
              </p>
            </div>
          </div>
        </div>
        <button className="border border-[#cccccc] bg-black text-white font-medium text-xs md:text-sm lg:text-base py-[10px] lg:py-[15px] min-w-38 lg:min-w-40 px-5 lg:px-6 rounded-md mt-2 capitalize cursor-pointer "
        >
          See more
        </button>

      </section >
      {/* land ownership */}
      <section className='w-full'>
        <div className="w-full relative pb-10 md:pb-20 lg:pb-[100px] flex-col flex-center">
          <div className="w-full lg:w-8/12 mx-auto relative">
            <div className="w-full relative py-15 lg:py-20  px-[22px]">
              <div className="w-full md:w-[85%] md:px-2 relative flex-center text-center flex-col gap-5 md:gap-8 mx-auto">
                <h5 className="text-orange-600 uppercase text-[20px] font-medium leading-[110%]">
                  Land ownership
                </h5>
                <div className="break-words text-gray-600 capitalize">
                  <h2 className="font-playfair font-medium text-[22px] md:text-[38px] lg:text-[44px] leading-[130%] tracking-[-1.1px] ">
                    Lasting value,
                  </h2>
                  <h2 className="text-[22px] md:text-[38px] lg:text-responsive-44 leading-[130%] tracking-[-1.1%] font-light">
                    limitless possibilities.
                  </h2>
                </div>
                <p className="w-full relative text-sm md:text-lg lg:text-responsive-18 text-gray-600 leading-[140%] tracking-[-1.1%]">
                  Owning land is more than a transaction it’s a foundation for
                  stability, freedom, and generational growth. At Ashapurna, we make
                  land ownership accessible and trustworthy for families.
                </p>
              </div>
            </div>
          </div>
          <div className="relative -top-5 px-6 w-full mx-auto">
            <div className="w-full relative pointer-events-auto hidden lg:block">
              <div className='mb-10'>
                <Swiper
                  modules={[Navigation, Autoplay]}
                  spaceBetween={20}
                  slidesPerView={2}
                  navigation={true}
                  pagination={{ clickable: true }}
                  autoplay={{ delay: 3000 }}
                  loop={true}
                >
                  <SwiperSlide>
                    <div className="relative overflow-hidden rounded-t-xl transition-all duration-500 lg:scale-100 lg:blur-0 ">
                      <div className="h-[440px] md:h-[500px] lg:h-[600px] w-full relative">
                        <img
                          alt="THRIVING LEGACIES - Land Ownership at Ashapurna"
                          className="object-cover object-center absolute h-full w-full inset-0"
                          src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/f0e3cf3d-7083-40e0-9da0-8b78abc8c9f8-1771906601.png"
                        />
                      </div>
                      <div className="w-full h-full absolute top-0 left-0 z-50 img-gradient" />
                      <p className="text-lg font-medium text-white absolute bottom-3 left-3 z-50">
                        THRIVING LEGACIES
                      </p>
                    </div>

                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="relative overflow-hidden rounded-t-xl transition-all duration-500 lg:scale-100 lg:blur-0 ">
                      <div className="h-[440px] md:h-[500px] lg:h-[600px] w-full relative">
                        <img
                          alt="FREEDOM TO EXPAND - Land Ownership at Ashapurna"
                          className="object-cover object-center absolute w-full h-full inset-0"
                          src="https://d3qnldyv492i08.cloudfront.net/ashapurna/images/projects/f581c52b-ba07-48ab-ae0b-8b3ccf5f7d53-1771908133.png"
                        />
                      </div>
                      <div className="w-full h-full absolute top-0 left-0 z-50 img-gradient" />
                      <p className="text-lg font-medium text-white absolute bottom-3 left-3 z-50">
                        FREEDOM TO EXPAND
                      </p>
                    </div>

                  </SwiperSlide>
                  ...
                </Swiper>
              </div>
              {/* <div className="swiper swiper-initialized swiper-horizontal w-full relative ownership-swiper swiper-backface-hidden">
                <div
                  className="swiper-wrapper"
                  style={{
                    transitionDuration: "0ms",
                    transitionDelay: "0ms",
                    transform: "translate3d(30px, 0px, 0px)"
                  }}
                >
                  <div
                    className="swiper-slide swiper-slide-active"
                    data-swiper-slide-index={1}
                    style={{ width: 599, marginRight: 20 }}
                  >
                    
                  <div
                    className="swiper-slide swiper-slide-next"
                    data-swiper-slide-index={0}
                    style={{ width: 599, marginRight: 20 }}
                  >
                    
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>
      {/* form section */}
      <section className='w-full'>
        <div className="w-full relative bg-cream-600">
          <div className="relative py-15 md:py-20 lg:py-[100px] text-center w-full">
            <div className="whitespace-nowrap text-gray-600 capitalize text-[22px] md:text-[36px] lg:text-[42px]  mb-6">
              <h2 className="font-playfair font-medium leading-[130%] tracking-[-1.1px]">
                your next chapter
              </h2>
              <h2 className="text-[20px] md:text-[38px] lg:text-[36px] leading-[130%] tracking-[-1.1%] font-light">
                Begins here
              </h2>
            </div>
            <div className="py-7 md:py-12 lg:py-16 px-7 md:px-13 lg:px-18 mt-5 md:mt-7 lg:mt-10 relative border-1  lg:border-[0.50px] w-10/12 md:w-9/12 lg:w-7/12 mx-auto border-black/50 rounded-xl">
              <form className="flex flex-col gap-7">
                <div className="w-full">
                  <input
                    id="name"
                    placeholder="Name"
                    className="bg-transparent w-full outline-none py-1 md:py-4 border-b-[0.70px] lg:border-b-1 px-1 md:px-2 text-sm lg:text-base leading-[110%] lg:px-4 border-black-400/30 text-black-400/60 placeholder:text-black-400/50"
                    type="text"
                    defaultValue=""
                    name="name"
                  />
                </div>
                <div className="w-full">
                  <input
                    id="phone"
                    placeholder="Phone Number"
                    maxLength={10}
                    className="bg-transparent w-full outline-none py-1 md:py-4 border-b-[0.70px] lg:border-b-1 px-1 md:px-2 text-sm lg:text-base leading-[110%] lg:px-4 border-black-400/30 text-black-400/60 placeholder:text-black-400/50"
                    type="tel"
                    defaultValue=""
                    name="phone"
                  />
                </div>
                <div className="w-full">
                  <input
                    id="email"
                    placeholder="Email"
                    className="bg-transparent w-full outline-none py-1 md:py-4  border-b-[0.70px] lg:border-b-1 px-1 md:px-2 text-sm lg:text-base leading-[110%] lg:px-4 border-black-400/30 text-black-400/60 placeholder:text-black-400/50"
                    type="email"
                    defaultValue=""
                    name="email"
                  />
                </div>
                <div className="w-full">
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Message"
                    rows={5}
                    className="bg-transparent w-full outline-none py-1 md:py-4 border-b-[0.70px] lg:border-b-1 px-1 md:px-2 text-sm lg:text-base leading-[110%] lg:px-4 border-black-400/30 text-black-400/60 placeholder:text-black-400/50 resize-none"
                    defaultValue={""}
                  />
                </div>
                <div className="w-full relative">
                  <button
                    type="submit"
                    className="border border-[#cccccc] bg-black text-white font-bold text-sm md:text-lg lg:text-base py-[10px] min-w-8/12 md:min-w-1/2 lg:min-w-3/12 rounded-md mt-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Submit
                  </button>
                </div>
                <p className="text-sm md:text-base lg:text-base leading-[130%] text-black-400/50 text-start pb-2">
                  Please do visit the
                  <span className="text-orange-800 underline" >
                    Privacy Policy
                  </span>
                  to understand how Ashapurna handles your personal data.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

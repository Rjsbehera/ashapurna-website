import React from 'react'
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMailOutline } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { CgYoutube } from "react-icons/cg";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <>
      <section className='bg-[#2A2A2A] w-full p-10'>
        <div className='max-w-{1320px] mx-auto'>
          <figure className='w-24 h-14 md:w-40 md:h-24'>
            <img className='w-[100%]' src="https://d3qnldyv492i08.cloudfront.net/ashapurna-new-logo.svg" alt="" />
          </figure>
          <div className='flex justify-between mt-10'>
            <div>
              <div className="flex flex-col gap-3  text-xs md:text-sm lg:text-base">
                <div className="flex items-center gap-1 flex-wrap text-white text-xl">
                  <FaPhoneAlt />
                  <a href="tel:+919314041747">9314041747,</a>
                  <a href="tel:+912912514747">0291-2514747,</a>
                  <a href="tel:+919057747747">9057747747</a>
                </div>
                <hr className="text-orange-800 w-2/12" />
                <a className="flex items-center gap-3 text-white text-xl" href="mailto:marketing@ashapurna.com">
                  <MdOutlineMailOutline />
                  <span className='text-white'>marketing@ashapurna.com</span>
                </a>
                <hr className="text-orange-800 w-2/12" />
                <div className="flex items-start gap-3 w-10/12 text-white text-xl">
                  <FaLocationDot />
                  <a
                    target="_blank"
                    className="text-xs md:text-sm lg:text-base text-white"
                    href="https://maps.app.goo.gl/FeF5XZYqBRymEDMH9"
                  >
                    4A, East Patel Nagar, Circuit House Road, Opposite LIC office, Jodhpur,
                    Rajasthan 342011
                  </a>
                </div>
              </div>

            </div>
            <div>
              <h3 className='text-[#E84604] text-xl'>Quick Links</h3>
              <ul>
                <li className='text-white py-2'>Home</li>
                <li className='text-white py-2'>About Us</li>
                <li className='text-white py-2'>CSR</li>
                <li className='text-white py-2'>Careers</li>
                <li className='text-white py-2'>Blogs</li>
                <li className='text-white py-2'>FAQs</li>
              </ul>
            </div>
            <div>
              <h3 className='text-[#E84604] text-xl'>Investors</h3>
              <ul>
                <li className='text-white py-2'>Corporate Profile</li>
                <li className='text-white py-2'>Investers</li>
                <li className='text-white py-2'>NRI Corner</li>
                <li className='text-white py-2'>RERA Disclaimer</li>
                <li className='text-white py-2'>Contact Us</li>
              </ul>
            </div>
            <div>
              <h3 className='text-[#E84604] text-xl'>Projects</h3>
              <ul>
                <li className='text-white py-2'>Recidentials</li>
                <li className='text-white py-2'>Commercials</li>
                <li className='text-white py-2'>Hospitality</li>
                <li className='text-white py-2'>Renewable Energies</li>
                <li className='text-white py-2'>Education</li>
              </ul>
              <h3 className='text-[#E84604] text-xl mt-5'>Others</h3>
              <ul>
                <li className='text-white py-2'>Privacy Policy</li>
                <li className='text-white py-2'>T & C</li>
              </ul>
            </div>
          </div>
          <div className='mt-10 border-t border-t-gray-400'>
            <h3 className='text-[#E84604] text-xl mt-10 mb-5'>Popular Searches</h3>
            <ul className="text-white text-xs md:text-sm lg:text-base gap-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
  <a href="/3-bhk-flats-in-ajmer-road-jaipur">
    <li className="hover:text-orange-600 transition-colors">
      3 BHK Flats in Ajmer Road Jaipur
    </li>
  </a>
  <a href="/3-4-bhk-flats-in-jaipur">
    <li className="hover:text-orange-600 transition-colors">
      3 &amp; 4 BHK Flats in Jaipur
    </li>
  </a>
  <a href="/flats-in-jodhpur">
    <li className="hover:text-orange-600 transition-colors">
      Flats In Jodhpur
    </li>
  </a>
  <a href="/plots-in-jodhpur">
    <li className="hover:text-orange-600 transition-colors">
      Plots In Jodhpur
    </li>
  </a>
  <a href="/villas-in-jodhpur">
    <li className="hover:text-orange-600 transition-colors">
      Villas in Jodhpur
    </li>
  </a>
  <a href="/2bhk-flats-in-jodhpur">
    <li className="hover:text-orange-600 transition-colors">
      2BHK Flats In Jodhpur
    </li>
  </a>
  <a href="/jda-property-in-jodhpur">
    <li className="hover:text-orange-600 transition-colors">
      JDA Property In Jodhpur
    </li>
  </a>
  <a href="/property-type">
    <li className="hover:text-orange-600 transition-colors">Property Type</li>
  </a>
  <a href="/houses-in-rajasthan">
    <li className="hover:text-orange-600 transition-colors">
      Houses in Rajasthan
    </li>
  </a>
</ul>

<div className="flex items-center gap-4 mt-10 mb-10">
  <a
    className="relative w-4 h-4 lg:w-5 lg:h-5 text-white text-xl"
    href="https://www.facebook.com/AshapurnaBuildconLtd/"
  >
   <CiFacebook />
  </a>
  <a
    className="relative w-4 h-4 lg:w-5 lg:h-5 text-white text-xl"
    href="https://www.youtube.com/channel/UC5uPodt1LPA-oDbgcjuYxEA"
  >
    <CgYoutube />
  </a>
  <a
    className="relative w-4 h-4 lg:w-5 lg:h-5 text-white text-xl"
    href="https://www.instagram.com/ashapurnabuildconltd/"
  >
    <FaInstagram />
  </a>
  <a
    className="relative w-4 h-4 lg:w-5 lg:h-5 text-white text-xl"
    href="https://in.linkedin.com/company/ashapurnabuildconltd"
  >
   <CiLinkedin />
  </a>
  <a
    className="relative w-4 h-4 lg:w-5 lg:h-5 text-white text-xl"
    href="https://in.pinterest.com/ashapurnabuildconltd/"
  >
   <FaPinterest />
  </a>
  <a
    className="relative w-4 h-4 lg:w-5 lg:h-5 text-white text-xl"
    href="https://x.com/ashapurnabl"
  >
   <FaXTwitter />
  </a>
</div>
<p className="text-white text-[10px] md:text-sm mb-5">© 2025 Ashapurna Buildcon Limited</p>


          </div>
        </div>
      </section>
    </>
  )
}

import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
import ServiceDetailsThumb from '/images/AmbulanceMedical.jpg';
import {
  FaArrowRight,
  FaArrowRightLong,
  FaRegFolderOpen,
} from 'react-icons/fa6';
import callIcon from '/images/call3..png';
import Faq from './Accordion/Faq';
import BookingModal from './Accordion/BookingModal';
import { useState } from 'react';
import { useServiceData } from '../../../Hooks/useServiceData';

const AmbulanceMedicalServiceDetails = () => {
  const { subServices } = useServiceData();
  console.log(subServices)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  return (
    <>
      <BreadCrumb
        breadCrumbTitle={'Service Details'}
        breadCrumbIcon={<FaArrowRightLong />}
        breadCrumbLink={'Ambulance Medical'}
      />
      <section className='py-[120px] bg-BodyBg-0'>
        <div className='Container'>
          <div className='grid grid-cols-3 gap-[50px] lg:gap-8 xl:gap-[50px]'>
            <div className='col-span-3 lg:col-span-2'>
              <div
                className='rounded-[30px] overflow-hidden'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                <img
                  src={ServiceDetailsThumb}
                  draggable='false'
                  className='w-full'
                />
              </div>
              <h2
                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                We can provide a medical in your own home or in one of our 50 clinics UK wide
              </h2>
              <p
                className='font-AlbertSans text-TextColor2-0 mt-5'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                If you’re a taxi driver needing a medical to prove your fitness to drive, DriveThruMedics offers a straightforward solution. Local councils require these assessments to ensure drivers meet essential health and safety standards. We provide affordable taxi medical exams across the UK or in the comfort of your own homes to help you meet licensing requirements with ease and efficiency.
              </p>
              <p
                className='font-AlbertSans text-TextColor2-0 mt-7 mb-11'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                Continually fashion orthogonal leadership skills whereas
                wireless metrics. Uniquely syndicate exceptio opportunities with
                interdependent users. Globally enhance fully tested
                meta-services rather than pan solutions. Proactively integrate
                client-integrate go forward architectures and turnkey
                meta-services. Interactively harness integrated ROI whereas
                frictionless products.
              </p>
              <div className='grid grid-cols-1 md:grid-cols-2 sm:items-center gap-8 mb-14'>
                {/* <div
                  className='flex flex-col sm:flex-row md:flex-col xl:flex-row gap-6 rounded-2xl border-2 border-white bg-white bg-opacity-25 px-[30px] py-8'
                  data-aos='fade-up'
                  data-aos-duration='500'
                > */}
                {/* <div className='size-20 rounded-full border-2 border-white bg-white bg-opacity-25 flex items-center justify-center'>
                    <img
                      src={icon}
                      draggable='false'
                    />
                  </div> */}
                {/* <div className='flex-1'>
                    <h5 className='font-AlbertSans font-bold text-[22px] text-HeadingColor-0'>
                      Make Appointment
                    </h5>
                    <p className='font-AlbertSans text-TextColor2-0 mt-1'>
                      Ethical network environmental architect go forward opportu
                      credibly implement
                    </p>
                  </div> */}
                {/* </div>
                <div
                  className='flex flex-col sm:flex-row md:flex-col xl:flex-row gap-6 rounded-2xl border-2 border-white bg-white bg-opacity-25 px-[30px] py-8'
                  data-aos='fade-up'
                  data-aos-duration='500'
                >
                  <div className='size-20 rounded-full border-2 border-white bg-white bg-opacity-25 flex items-center justify-center'>
                    <img
                      src={icon2}
                      draggable='false'
                    />
                  </div> */}
                {/* <div className='flex-1'>
                    <h5 className='font-AlbertSans font-bold text-[22px] text-HeadingColor-0'>
                      Get Consultation
                    </h5>
                    <p className='font-AlbertSans text-TextColor2-0 mt-1'>
                      Ethical network environmental architect go forward opportu
                      credibly implement
                    </p>
                  </div> */}
                {/* </div> */}
              </div>
              {/* <div
                className='flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-[64px] bg-PrimaryColor-0 rounded-2xl px-4 sm:px-10 py-7'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                <div className='text-white relative before:absolute before:top-0 before:hidden sm:before:block before:-right-8 before:w-[2px] before:h-[48px] before:bg-white before:bg-opacity-25'>
                  <FaUserDoctor size={'50'} />
                </div>
                <h4 className='font-DMSans font-medium text-xl sm:text-[22px] text-white italic'>
                  Competently architect intermandated deliverables client niches
                  continually underwhelm
                </h4>
              </div> */}
              <h2
                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                What’s Involved in a Taxi Medical?
              </h2>
              <img src="" alt="" />
              <p
                className='font-AlbertSans text-TextColor2-0 mt-6 mb-6'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                Our assessments are completed by GMC-registered doctors and are designed to meet the Group 2 medical standards required for licensed drivers. Typically, your exam will include:
              </p>
              <ul className='font-AlbertSans text-TextColor2-0 list-disc'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                <li >ID verification, including proof of address</li>
                <li>A review of your medical history</li>
                <li>Physical assessments such as height, weight, blood pressure, and heart rate
                </li>
                <li>An eye test</li>
              </ul>
              <h2
                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-24'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                Why Choose DriveThruMedics?
              </h2>
              <p
                className='font-AlbertSans text-TextColor2-0 mt-6 mb-11'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                With a fee of just £40, our taxi medical exams are competitively priced, and we offer flexible appointments, including evenings and weekends. With clinics in key cities across the country, we make it convenient for you to get the assessment you need, wherever you’re located. Our service works with various councils, so you can be confident that our exams meet council standards.
              </p>
              <p
                className='font-AlbertSans text-TextColor2-0 mt-6 mb-11'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                Choose DriveThruMedics for a quick, reliable, and affordable taxi medical that keeps you safely on the road.
              </p>
              <Faq />
            </div>
            <div className='col-span-3 lg:col-span-1'>
              <div
                className='rounded-2xl px-7 pt-7 pb-6 overflow-hidden bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-7'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                <h4 className='font-AlbertSans font-semibold text-2xl text-HeadingColor-0 pb-2 mb-8 relative before:absolute before:bottom-0 before:left-0 before:w-7 before:h-[2px] before:bg-PrimaryColor-0'>
                  Categories
                </h4>
                <ul className='mt-8'>
                  <li>
                    <Link to={'/service_details'}>
                      <button className='w-full font-AlbertSans text-left text-white transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-PrimaryColor-0 bg-opacity-100 border-2 border-PrimaryColor-0 border-opacity-100 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                        <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                          <FaRegFolderOpen className='text-white transition-all duration-500 group-hover:text-white' />
                          Driver Medical
                        </span>
                        <FaArrowRightLong className='text-white transition-all duration-500 group-hover:text-white' />
                      </button>
                    </Link>
                  </li>
                  <li>
                    <Link to={'/TaxiMedicalServiceDetails'}>
                      <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                        <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                          <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                          Taxi Medical
                        </span>
                        <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                      </button>
                    </Link>
                  </li>
                  <li>
                    <Link to={'/HGV_LGVServiceDetails'}>
                      <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                        <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                          <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                          HGV/LGV Medical
                        </span>
                        <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                      </button>
                    </Link>
                  </li>
                  {/* <li>
                    <Link to={'/service_details4'}>
                      <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                        <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                          <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                          Mental Care
                        </span>
                        <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                      </button>
                    </Link>
                  </li> */}
                  {/* <li>
                    <Link to={'/service_details5'}>
                      <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                        <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                          <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                          Hematology
                        </span>
                        <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                      </button>
                    </Link>
                  </li> */}
                </ul>
              </div>
              {/* <div
                className='rounded-2xl px-7 pt-7 pb-6 overflow-hidden bg-white bg-opacity-20 border-2 border-white border-opacity-80 mb-7'
                data-aos='fade-up'
                data-aos-duration='500'
              >
                <h4 className='font-AlbertSans font-semibold text-2xl text-HeadingColor-0 pb-2 mb-8 relative before:absolute before:bottom-0 before:left-0 before:w-7 before:h-[2px] before:bg-PrimaryColor-0'>
                  Downloads
                </h4>
                <ul className='mt-8'>
                  <li>
                    <Link to={'/'}>
                      <button className='w-full font-AlbertSans bg-HeadingColor-0 text-left text-white transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-lg bg-HoverColor-0 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:text-white'>
                        <span className='flex items-center gap-3'>
                          <BsFileEarmarkPdf
                            size={'20'}
                            className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white'
                          />
                          Service Report
                        </span>
                        <HiDownload
                          size={'24'}
                          className='text-white'
                        />
                      </button>
                    </Link>
                  </li>
                  <li>
                    <Link to={'/'}>
                      <button className='w-full font-AlbertSans bg-HeadingColor-0 text-left text-white transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-lg bg-HoverColor-0 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:text-white'>
                        <span className='flex items-center gap-3'>
                          <BsFileEarmarkPdf
                            size={'20'}
                            className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white'
                          />
                          Service Lists
                        </span>
                        <HiDownload
                          size={'24'}
                          className='text-white'
                        />
                      </button>
                    </Link>
                  </li>
                </ul>
              </div> */}
              <div
                className="rounded-2xl px-9 overflow-hidden bg-[url('/images/company-bg.png')] bg-cover bg-no-repeat bg-center py-[50px]"
                data-aos='fade-up'
                data-aos-duration='500'
              >
                <div className='relative before:absolute before:size-[90px] before:-top-[10px] before:-left-[10px] before:animate-rotational before:rounded-full before:border-[3px] before:border-dashed before:border-PrimaryColor-0 '>
                  <img
                    src={callIcon}
                    draggable='false'
                  />
                </div>
                {(() => {
                  const ambulanceService = subServices.find(service => service.key === "Ambulance_Medical");
                  return (
                    <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                      Ambulance Medicals – ONLY <span className='text-xl font-bold'> £{ambulanceService?.price}</span>
                    </h6>
                  );
                })()}
                <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                  In your own home or in one of our clinics
                </h6>
                <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                  In your own home or in one of our clinics
                </h6>
                <button onClick={openModal}
                  className='font-AlbertSans text-white flex gap-2 items-center bg-PrimaryColor-0 w-full h-[58px] rounded-md justify-center z-10 relative before:absolute before:top-0 before:right-0 before:scale-0 before:-z-10 before:w-full before:h-full before:bg-SecondaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:scale-100 hover:text-white'>
                  Book Now
                  <FaArrowRight />
                </button>
              </div>
              <BookingModal isOpen={isModalOpen} onClose={closeModal} />
            </div>
          </div>
        </div>
      </section>
      {/* <Subscribe /> */}
    </>
  );
};

export default AmbulanceMedicalServiceDetails;

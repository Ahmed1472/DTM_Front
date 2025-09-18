import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
// import ServiceDetailsThumb from '/images/BoxingDetail.jpg';
import CircumcisionImg from '/images/Circumcision.jpg'
import {
    FaArrowRight,
    FaArrowRightLong,
    FaRegFolderOpen,
    FaUserDoctor,
} from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';
import icon from '/images/dtls-icn.png';
import icon2 from '/images/dtls-icn2.png';
import callIcon from '/images/call3..png';
import Faq from './Accordion/Faq';
import { BsFileEarmarkPdf } from 'react-icons/bs';
import { HiDownload } from 'react-icons/hi';
import Subscribe from '../../../Component1/Subscribe/Subscribe';
import { useState } from 'react';
import BookingModal from './Accordion/BookingModal';
import { useServiceData } from '../../../Hooks/useServiceData';

const CircumcisionServiceDetails = () => {
    const { subServices } = useServiceData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <>
            <BreadCrumb
                breadCrumbTitle={'Service Details'}
                breadCrumbIcon={<FaArrowRightLong />}
                breadCrumbLink={'Circumcision Medical'}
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
                                    src={CircumcisionImg}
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
                            <h2
                                className='font-AlbertSans font-bold text-[23px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                What We Offer
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our circumcision procedures are available for boys aged 0 to 2 years, performed by GPs and surgeons with over 20 years of clinical experience in circumcisions. We support families seeking circumcision for religious, cultural, or personal reasons, using modern, child-friendly techniques to ensure a supportive and respectful experience.
                                Our clinics operate nationwide, and we offer multilingual support in over 10 languages so families from all backgrounds feel confident and cared for.
                            </p>
                            <div className='grid grid-cols-1 md:grid-cols-2 sm:items-center gap-8 mb-14'>
                            </div>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Age & Pricing
                            </h2>
                            <img src="" alt="" />
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li><b>0 to 12 months</b> – £150</li>
                                <li><b>1 to 2 years</b> – £200</li>
                                <li><b>Over 2 years</b> – Please contact us to discuss your options directly</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Why Choose DriveThruMedics?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-8 '
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li className='mb-2'>🩺 <b>Doctor-led care</b> – Performed by experienced GPs and surgeons with 20+ years in practice</li>
                                <li className='mb-2'>📍 <b>Clinics across the UK</b> – Easy access for families nationwide</li>
                                <li className='mb-2'>🌍 <b>Multilingual support</b> – Over 10 languages including Urdu, Arabic, Punjabi, Bengali, Somali and more</li>
                                <li className='mb-2'>🧼 <b>Sterile environment</b> – Clean, clinical settings for maximum safety and hygiene</li>
                                <li className='mb-2'>✅ <b>Low-risk procedure</b> – Quick and effective with excellent aftercare</li>
                                <li className='mb-2'>🤝 <b>Cultural and religious sensitivity</b> – Trusted by diverse communities</li>
                                <li className='mb-2'>📞 <b>24-hour support line</b> – For reassurance and post-procedure queries</li>
                            </ul>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-4'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                We will walk you through all the <b>benefits and potential risks</b> so you can make a confident, informed decision.
                            </p>

                            <h2
                                className='font-AlbertSans font-bold text-[23px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                What to Expect
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-8 '
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li className='mb-2'><b>Pre-procedure consultation</b> – Discuss your child’s health, ask questions, and receive tailored guidance</li>
                                <li className='mb-2'><b>On the day</b> – The procedure takes 20–30 minutes and is performed under safe, local anaesthesia</li>
                                <li className='mb-2'><b>Aftercare</b> – You'll receive a healing pack, detailed instructions, and a 24-hour contact line for reassurance</li>
                                <li className='mb-2'><b>Optional follow-up</b> – If required for extra peace of mind</li>
                            </ul>

                            <h2
                                className='font-AlbertSans font-bold text-[23px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Book or Enquire
                            </h2>

                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-4'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                📞<b>Ready to book or have questions?</b>
                                Our friendly, multilingual team is here to help. We’ll guide you through the entire process and find the nearest clinic that suits your needs.
                            </p>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-4'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            ><b>Contact us today</b> to speak with an advisor or to schedule your consultation.</p>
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
                                        <Link to={'/MotorSportsServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-white transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-PrimaryColor-0 bg-opacity-100 border-2 border-PrimaryColor-0 border-opacity-100 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-white transition-all duration-500 group-hover:text-white' />
                                                    Motor Sports
                                                </span>
                                                <FaArrowRightLong className='text-white transition-all duration-500 group-hover:text-white' />
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={'/ScubaDivingServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Scuba Diving
                                                </span>
                                                <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={'/HorseRidingServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Horse Riding
                                                </span>
                                                <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={'/SkyDivingServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Sky Diving
                                                </span>
                                                <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                            </button>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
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
                                    const Service = subServices.find(service => service.key === "Circumcision_Services");
                                    return (
                                        <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                                            Circumcision Service – ONLY <span className='text-xl font-bold'> £{Service?.price}</span>
                                        </h6>
                                    );
                                })()}
                                <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                                    In your own home/gym or in one of our clinics
                                </h6>
                                {/* <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                                    In your own home or in one of our clinics
                                </h6> */}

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

export default CircumcisionServiceDetails;

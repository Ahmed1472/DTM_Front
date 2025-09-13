import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
import ServiceDetailsThumb from '/images/SportMassageDetail.jpg';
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
import BookingModal from './Accordion/BookingModal';
import { useState } from 'react';
import { useServiceData } from '../../../Hooks/useServiceData';

const SportsMassageServiceDetails = () => {
    const { subServices } = useServiceData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <>
            <BreadCrumb
                breadCrumbTitle={'Service Details'}
                breadCrumbIcon={<FaArrowRightLong />}
                breadCrumbLink={'Sports Massage Medical'}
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
                                Massage Therapy by DriveThruMedics
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Relax, recover, and rejuvenate with our expert massage services. Whether you need relief from muscle tension, recovery after training, or a moment of relaxation, we offer a range of professional treatments tailored to your needs. Our experienced therapists provide sessions in our clinics or in the comfort of your own home.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our Massage Services
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>✔ Sports Massage – Designed for athletes and active individuals to aid recovery and prevent injuries. [£ ]</li>
                                <li>✔ Deep Tissue Massage – Targets deep layers of muscle to relieve chronic pain and tension. [£_]</li>
                                <li>✔ Improved flexibility and loosening of stiff joints</li>
                                <li>✔ Swedish Massage – A gentle, relaxing massage that improves circulation and reduces stress. [£]</li>
                                <li>✔ Trigger Point Therapy – Focuses on specific knots and tight muscles to release tension. [£__]</li>
                                <li>✔ Pregnancy Massage – A safe and soothing treatment for expectant mothers. [£____]</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Why Choose DriveThruMedics?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 mt-3 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>✔ Experienced and fully qualified therapists</li>
                                <li>✔ Convenient locations or at-home visits</li>
                                <li>✔ Flexible appointments, including evenings and weekends</li>
                                <li>✔ Tailored treatments for your individual needs</li>
                            </ul>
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
                                        <Link to={'/IVDripsServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    IV Drips
                                                </span>
                                                <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={'/VitInjectionServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Vit B12 Injection
                                                </span>
                                                <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={'/CuppingTherapyServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Cupping Therapy
                                                </span>
                                                <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={'/ChiropracticServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Chiropractic Service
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
                                    const Service = subServices.find(service => service.key === "Sports_Massage");
                                    return (
                                        <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                                            Sports Massage – ONLY <span className='text-xl font-bold'> £{Service?.price}</span>
                                        </h6>
                                    );
                                })()}
                                <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                                    In your own home or in one of our clinics
                                </h6>
                                {/* <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                                    In your own home or in one of our clinics
                                </h6> */}
                                <button
                                    onClick={openModal}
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

export default SportsMassageServiceDetails;

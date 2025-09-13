import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
import ServiceDetailsThumb from '/images/MotorDetail.jpg';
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

const MotorSportsServiceDetails = () => {
    const { subServices } = useServiceData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <>
            <BreadCrumb
                breadCrumbTitle={'Service Details'}
                breadCrumbIcon={<FaArrowRightLong />}
                breadCrumbLink={'Motor Sports Medical'}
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
                            <h2
                                className='font-AlbertSans font-bold text-[23px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                MotorSport Medicals for Racers
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Need a motorsport license? <b>DriveThruMedics</b> makes the process <b>fast, easy, and hassle-free.</b> Let us take care of your medical so you can focus on the race! 🏁
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[23px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Renewal of National or Inter Club – Race, Truck, or Long Circuit Kart Licences
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li >{'If you are aged <14-44>, only a vision test is required.'}</li>
                                <li>{'If you are 45<+, a vision test is required every 36 months.'}</li>
                                <li>{'If you are 60<+, a medical assessment and resting ECG are required.'}</li>
                                <li>{'Medical assessments are mandatory at ages <60, 65, 70, 72> and annually from 74<+'}</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[23px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Renewal of International Licences
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li >{'Your previous medical examination is valid for 12 months and can be used for renewal if your application is received and processed before expiration.'}</li>
                                <li>{'When upgrading from National to International level, the licence must be processed within 3 months of completing a medical examination.'}</li>
                                <li>{'A valid ECG (heart tracing) is required for all applicants (previous ECGs are valid for 24 months).'}</li>
                                <h2 className='font-AlbertSans font-bold text-[23px] text-HeadingColor-0 capitalize mt-8'>
                                    ECG Requirements:
                                </h2>
                                <li>{'<44 and below: A resting ECG is required.'}</li>
                                <li>{'45+<: An exercise ECG is required (a signed cardiologist’s report must be submitted).'}</li>
                            </ul>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-7 mb-11'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                If you have reached one of these age milestones since your last medical report, you must undergo a medical assessment and a resting ECG.
                            </p>
                            <div className='grid grid-cols-1 md:grid-cols-2 sm:items-center gap-8 mb-14'>
                            </div>

                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                What’s Involved in a MotorSport Medical?
                            </h2>
                            <img src="" alt="" />
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our assessments are completed by GMC-registered doctors and are designed to meet MSA standard. Typically, your exam will include:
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
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-4'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                At DriveThruMedics, we provide <b>comprehensive motorsport medicals</b> for just <b>£60</b>, ensuring you meet licensing requirements without hassle.
                            </p>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-4'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                We offer <b>ultimate flexibility</b>—get your medical <b>at the track, in the comfort of your home, or at one of our 50 clinics nationwide</b>. With appointments available <b>evenings and weekends</b>, we fit around your schedule.
                            </p>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-4'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Wherever you are, we make it easy to stay <b>race-ready</b>. Choose DriveThruMedics for a <b>fast, reliable, and affordable</b> motorsport medical. 🏁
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
                                        <Link to={'/BoxingMedicalServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-white transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-PrimaryColor-0 bg-opacity-100 border-2 border-PrimaryColor-0 border-opacity-100 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-white transition-all duration-500 group-hover:text-white' />
                                                    Boxing Sport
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
                                    const Service = subServices.find(service => service.key === "Motor_Sport");
                                    return (
                                        <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                                            Motor Sports Medical – ONLY <span className='text-xl font-bold'> £{Service?.price}</span>
                                        </h6>
                                    );
                                })()}
                                <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                                    In your own home/at the track or in one of our clinics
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

export default MotorSportsServiceDetails;

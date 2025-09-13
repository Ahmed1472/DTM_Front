import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
import ServiceDetailsThumb from '/images/ExerciseDetail.jpg';
import {
    FaArrowRight,
    FaArrowRightLong,
    FaRegFolderOpen,
} from 'react-icons/fa6';
import callIcon from '/images/call3..png';
import Faq from './Accordion/Faq';
import { useState } from 'react';
import BookingModal from './Accordion/BookingModal';
import { useServiceData } from '../../../Hooks/useServiceData';

const ExerciseEcgServiceDetails = () => {
    const { subServices } = useServiceData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <>
            <BreadCrumb
                breadCrumbTitle={'Service Details'}
                breadCrumbIcon={<FaArrowRightLong />}
                breadCrumbLink={'Exercise Ecg Medical'}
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
                                Exercise ECG Test
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our Exercise ECG (Electrocardiogram) test provides essential insights into your heart's health, helping to monitor its response under physical stress. Also known as a “stress test,” it identifies potential issues that might not be visible while at rest.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                What Does an Exercise ECG Involve?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Heart Monitoring Under Exercise: The test records your heart's electrical activity while walking or jogging on a treadmill.</li>
                                <li>Blood Pressure and Rhythm Tracking: We track both your blood pressure and heart rhythm throughout the test to provide comprehensive insights.</li>
                                <li>Gradual Intensity: The treadmill's speed and incline gradually increase, simulating various levels of exertion.</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Why Take an Exercise ECG?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Identify Hidden Cardiac Issues: Some heart conditions only appear during physical stress, and the Exercise ECG helps reveal these.</li>
                                <li>Assess Cardiovascular Health: Ideal for those with risk factors like high blood pressure, chest pain, or a family history of heart disease.</li>
                                <li>Prepare for Physical Activity: If you're considering a new fitness program, this test ensures your heart is ready for increased activity.</li>
                                <li>Required for Job Assessments: The Exercise ECG is often necessary for job-related medicals (e.g., driver medicals) or for individuals with pre-existing heart conditions.</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Important Information
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Available at selected clinics.</li>
                                <li>Cost: £375.</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Safe, Expert-Led Testing
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our skilled professionals guide you through the test, ensuring comfort and safety. Once complete, the results are analysed by our in house cardiology consultant, giving you and your doctor a clear picture of your heart health and helping you make informed decisions about exercise and lifestyle.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-HeadingColor-0 capitalize mt-8 mb-10'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Speak to a member of our team if you have any questions.
                            </h2>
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
                                        <Link to={'/service_details3'}>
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
                                        <Link to={'/service_details3'}>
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
                                        <Link to={'/service_details3'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Sports Massage
                                                </span>
                                                <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                            </button>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={'/service_details3'}>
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
                                    const Service = subServices.find(service => service.key === "Exercise_ECG");
                                    return (
                                        <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                                            Exercise Ecg Service – ONLY <span className='text-xl font-bold'> £{Service?.price}</span>
                                        </h6>
                                    );
                                })()}
                                <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                                    In your own home or in one of our clinics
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

export default ExerciseEcgServiceDetails;

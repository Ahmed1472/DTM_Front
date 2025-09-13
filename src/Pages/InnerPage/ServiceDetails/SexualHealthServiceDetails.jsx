import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
import ServiceDetailsThumb from '/images/SexualDetail.jpg';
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

const SexualHealthServiceDetails = () => {
    const { subServices } = useServiceData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <>
            <BreadCrumb
                breadCrumbTitle={'Service Details'}
                breadCrumbIcon={<FaArrowRightLong />}
                breadCrumbLink={'Sexual Health Medical'}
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
                                className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Confidential Sexual Health Screening
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Taking control of your sexual health is an important part of overall wellbeing. Our discreet, private screening services offer fast, reliable tests to keep you informed, protected, and confident.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                What Does a Sexual Health Screen Involve?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3 mb-0'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Comprehensive STI Panels: Designed to test for a wide range of common infections such as chlamydia, gonorrhoea, HIV, and syphilis.</li>
                                <li>Targeted Screening: Select individual tests based on symptoms, concerns, or medical history – including herpes, hepatitis, and more.</li>
                                <li>Quick & Confidential Results: All tests are conducted in a safe, non-judgemental environment with results returned promptly and confidentially.</li>
                                <li>Advice & Follow-Up Support: Our clinical team offers guidance on your results and can help with treatment options if required.</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our Sexual Health Packages
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Choose from a range of tailored options to suit your needs:
                            </p>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3 mb-0'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Full STD Panel – £345
                                    Tests for: Chlamydia, Gardnerella Vaginalis, Gonorrhoea, Hepatitis B, Hepatitis C, HIV, Mycoplasma, Syphilis, Trichomonas Vaginalis, Ureaplasma, Herpes Simplex I/II (Current Infection)</li>
                                <li>Hepatitis & HIV Screen – £135
                                    Tests for: Hepatitis B, Hepatitis C, HIV, Syphilis
                                </li>
                                <li>Hepatitis B Only – £60</li>
                                <li>Chlamydia, Gonorrhoea & Syphilis – £115</li>
                                <li>Herpes Simplex I & II (Current Infection) – £160</li>
                                <li>Urine Test for Chlamydia & Gonorrhoea – £70</li>
                            </ul>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                If you require any further tests not listed please contact our team. We will be able to help facilitate this for you.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Why Choose Us for Sexual Health Screening?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Private & Discreet: Your comfort and confidentiality are our top priorities.</li>
                                <li>Flexible Testing Options: Choose from individual tests or full panels tailored to your needs. If what you require is not listed please give our team a call and we will arrange this for you.</li>
                                <li>Expert Support: Our experienced team is available to answer your questions and guide you through your next steps.</li>
                            </ul>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Expert Support: Our experienced team is available to answer your questions and guide you through your next steps.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Book Your Screening Today
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Stay proactive and protect your health. Schedule your confidential sexual health screening with us today.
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
                                        <Link to={'/service_details3'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    All Blood Tests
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
                                                    Alcohol and Drug Tests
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
                                                    Exercise ECG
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
                                    const Service = subServices.find(service => service.key === "Sexual_Health_Screens");
                                    return (
                                        <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                                            Sexual Health Medical – ONLY <span className='text-xl font-bold'> £{Service?.price}</span>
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

export default SexualHealthServiceDetails;

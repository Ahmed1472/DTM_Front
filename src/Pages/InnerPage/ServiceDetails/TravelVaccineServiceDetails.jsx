import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
import ServiceDetailsThumb from '/images/VaccineDetail.jpg';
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

const TravelVaccineServiceDetails = () => {
    const { subServices } = useServiceData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <>
            <BreadCrumb
                breadCrumbTitle={'Service Details'}
                breadCrumbIcon={<FaArrowRightLong />}
                breadCrumbLink={'Travel Vaccine Medical'}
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
                                Travel Vaccinations for a Safe and Healthy Trip
                            </h2>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Protect Your Health Wherever You Go
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Planning a trip abroad? Whether you’re off on a tropical escape, an adventurous backpacking trip, or a work assignment overseas — make sure you're protected. Our travel vaccination service ensures you're covered against region-specific diseases, so you can explore with confidence and peace of mind.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                What Are Travel Vaccines?
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Travel vaccines help guard against infectious diseases more prevalent in certain countries than at home. These vaccines prepare your immune system to fight off harmful pathogens, keeping you safe from avoidable illnesses while you travel.
                            </p>
                            <hr />
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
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
                                <b>We provide a full range of recommended and required travel vaccines, tailored to your destination and itinerary:</b>
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Cholera Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for aid workers and those traveling to regions with poor sanitation, such as parts of Africa and Asia.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Dengue Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for travelers who have had dengue before and are going to endemic areas, including parts of Southeast Asia and Central America.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Diphtheria Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended if traveling to areas with high rates of diphtheria, especially if your last dose was over 10 years ago.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Hepatitis A Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for travelers to regions with poor sanitation, including parts of Africa, Asia, and South America.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Hepatitis B Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for travelers to areas where hepatitis B is common, especially for those engaging in high-risk activities.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Japanese Encephalitis Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for long-term travelers to rural areas of Asia and the Western Pacific, particularly during summer months.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Meningococcal Meningitis Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for travelers to areas in Africa and Saudi Arabia (Hajj or Umrah).
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Measles, Mumps, and Rubella (MMR) Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Ensure up-to-date vaccination before traveling, especially to regions with outbreaks of these diseases.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Polio Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for travelers to areas where polio is still a risk, such as Pakistan and Afghanistan.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Rabies Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for travelers spending extended time in areas with rabies, such as parts of Africa, Asia, and Latin America.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Tetanus Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended if your last tetanus vaccine was over 10 years ago or if traveling to areas with limited healthcare.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Tick-borne Encephalitis (TBE) Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for travelers to forests or rural areas in Europe and Asia, particularly during tick season.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Tuberculosis (TB) Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for long-term travelers to regions with high TB incidence, such as parts of Africa and Asia.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Typhoid Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Recommended for travelers to areas with poor sanitation, such as parts of Africa, Asia, and South America.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[18px] text-PrimaryColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Yellow Fever Vaccination
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-2 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Required for entry to certain countries in Africa and South America, especially if traveling to endemic areas.
                            </p>
                            <hr />
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Why Choose DriveThruMedics?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li >Destination-Specific Advice – Our clinicians tailor recommendations to your travel location, trip duration, and health history.</li>
                                <li>Fast & Flexible Appointments – Get vaccinated at a time that suits you. We make travel health planning quick and easy.</li>
                                <li>Official Documentation – We provide valid vaccine certificates for entry requirements, including the Yellow Fever certificate (ICVP).</li>
                                <li>Experienced Team – Our healthcare professionals are trained in travel medicine and can answer any concerns you have before your trip..</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-18'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Book Your Travel Vaccines Today
                            </h2>
                            <p
                                className='font-AlbertSans text-black-0 mt-6 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Don’t leave your health to chance. Book your travel vaccinations with DriveThruMedics and get expert protection for wherever your journey takes you.s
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
                                        <Link to={'/FitToFlyServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Fit To Fly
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
                                    const Service = subServices.find(service => service.key === "Travel_Vaccine");
                                    return (
                                        <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                                            Travel Vaccine – ONLY <span className='text-xl font-bold'> £{Service?.price}</span>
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

export default TravelVaccineServiceDetails;

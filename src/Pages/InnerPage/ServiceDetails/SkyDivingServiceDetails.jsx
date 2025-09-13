import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
import ServiceDetailsThumb from '/images/SkyDiveDetail.jpg';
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

const SkyDivingServiceDetails = () => {
    const { subServices } = useServiceData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <>
            <BreadCrumb
                breadCrumbTitle={'Service Details'}
                breadCrumbIcon={<FaArrowRightLong />}
                breadCrumbLink={'Sky Divingx Medical'}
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
                                Skydiving Medical Assessment
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Dreaming of soaring through the skies? Before you jump, a Skydiving Medical Assessment ensures you're physically prepared for the adrenaline rush and unique pressures of high-altitude diving.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Why Get a Skydiving Medical?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li><b>Safety in Extreme Conditions</b>:Skydiving puts unique stress on your heart and lungs, so a health check is essential to keep you safe.</li>
                                <li><b>Meet Skydiving Standards</b>:Ensure you meet fitness standards required by diving organizations so you’re cleared for take-off.</li>
                                <li><b>Optimize Your Dive</b>:Know your body is ready for the altitude changes, excitement, and thrill of the jump</li>
                            </ul>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our efficient and professional medical check will get you ready to take that leap! Book your skydiving medical today and get cleared for an adventure of a lifetime.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Ready to Take the Leap? Get Your Skydive Medical Sorted for Just £80!
                            </h2>
                            <img src="" alt="" />
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Skydiving is an unforgettable thrill—but before you jump, your safety comes first. A mandatory medical assessment (compliant with the British Parachute Association guidelines) ensures you’re fit to fly, checking for any hidden risks that could affect your dive.
                            </p>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                At just <b>£80</b>, our streamlined medical review covers all the essentials. <b>No surprises, no delays</b>—just a quick, professional check so you can focus on the adrenaline, not the paperwork.
                            </p>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <b>Why wait?</b> Book your assessment now and get cleared for take-off!
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Who might need a Skydiving Medical?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-4 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Tandem Jumpers </li>
                                <li>Solo Student Jumpers</li>
                                <li>Licensed Skydivers</li>
                                <li>40s – 70+</li>
                                <p>Anyone with pre-existing medical conditions e.g.:</p>
                                <li>Hypertension</li>
                                <li>Lung disease</li>
                                <li>Diabetes</li>
                                <li>Epilepsy</li>
                                <p>Severe head injury or recurrent blackouts</p>
                                <p>Any kind of brain or nervous system disease</p>
                                <p>Recurring injuries or recent surgery</p>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-18 mb-2'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                BPA Skydiving Medicals Forms
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-4 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Tandem Skydiving:
                            </p>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Self-declaration form 115A. </li>
                                <li>If you have any health concerns listed, one of our GMC certified practitioners will be required to fill out form 115B. </li>
                            </ul>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-4 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Solo Skydiving:
                            </p>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Self-declaration form 115C</li>
                                <li>If you have any health concerns listed, one of our GMC certified practitioners will be required to fill out form 115B. </li>
                            </ul>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-4 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                            </p>*Please note, any external GP submissions may require additional review. Our doctors are very familiar with skydiving requirements and can expedite the process*
                            <div
                                className="mt-12"
                                data-aos="fade-up"
                                data-aos-duration="600"
                            >
                                <div className="overflow-x-auto bg-white rounded-2xl shadow-md border border-gray-200 mb-6">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-HeadingColor-0">
                                            <tr>
                                                <th className="px-6 py-4 text-left text-white text-lg font-medium tracking-wide w-1/2">
                                                    What does a skydiving medical involve?
                                                </th>
                                                <th className="px-6 py-4 text-left text-white text-lg font-medium tracking-wide w-1/2">
                                                    What will you need to bring?
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-100 text-TextColor2-0 text-base font-AlbertSans">
                                            <tr>
                                                <td className="px-6 py-3">Medical history review</td>
                                                <td className="px-6 py-3">Identification (driving license/passport)</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-3">Medications</td>
                                                <td className="px-6 py-3">List of current medications</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-3">Weight and height</td>
                                                <td className="px-6 py-3">GP summary</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-3">Blood pressure</td>
                                                <td className="px-6 py-3">Any eyewear</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-3">Physical examination</td>
                                                <td className="px-6 py-3">Any previous medical certificates</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-3">Functional examinations</td>
                                                <td className="px-6 py-3">—</td>
                                            </tr>
                                            <tr>
                                                <td className="px-6 py-3">Vision and hearing test</td>
                                                <td className="px-6 py-3">—</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <h2
                                className='font-AlbertSans font-bold text-[28px] text-HeadingColor-0 capitalize mt-18'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Why Choose DriveThruMedics?
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li >✅ Experienced GMC-registered doctors</li>
                                <li>✅ Clinics nationwide or in-home appointments</li>
                                <li>✅ Evening & weekend availability</li>
                                <li>✅ All forms provided in advance</li>
                                <li>✅ <b>Only £80</b> — no hidden costs</li>
                            </ul>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-6 mb-6'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                We take the stress out of your jockey medical, offering a smooth, professional service wherever you're based in the UK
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
                                        <Link to={'/BoxingMedicalServiceDetails'}>
                                            <button className='w-full font-AlbertSans text-left text-HeadingColor-0 transition-all duration-500 group px-7 py-4 flex items-center justify-between rounded-md bg-white bg-opacity-30 border-2 border-white border-opacity-80 mb-3 overflow-hidden z-[1] relative before:absolute before:top-0 before:right-0 before:w-0 before:-z-[1] before:h-full before:bg-PrimaryColor-0 before:rounded before:transition-all before:duration-500 hover:before:w-full hover:before:left-0 hover:border-PrimaryColor-0 hover:text-white'>
                                                <span className='flex items-center gap-3 lg:gap-1 xl:gap-3'>
                                                    <FaRegFolderOpen className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
                                                    Boxing Sports
                                                </span>
                                                <FaArrowRightLong className='text-PrimaryColor-0 transition-all duration-500 group-hover:text-white' />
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
                                    const Service = subServices.find(service => service.key === "Sky_Diving");
                                    return (
                                        <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                                            Sky Diving – ONLY <span className='text-xl font-bold'> £{Service?.price}</span>
                                        </h6>
                                    );
                                })()}
                                <h6 className='font-AlbertSans font-medium text-m text-white mt-3 mb-2'>
                                    In your own home or in one of our clinicss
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

export default SkyDivingServiceDetails;

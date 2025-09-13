import { Link } from 'react-router-dom';
import BreadCrumb from '../../../Shared/BreadCrumb/BreadCrumb';
import ServiceDetailsThumb from '/images/DrugDetail.jpg';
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

const AlcoholAndDrugServiceDetails = () => {
    const { subServices } = useServiceData();

    const drugTableData = [
        {
            drug: 'Marijuana (THC)',
            type: 'Screening',
            urine: '50',
            blood: '1–2',
            saliva: '4–10',
            hair: '0.1–1.0',
            detection: 'Urine: 3–30d\nBlood: 1–2d\nSaliva: 1–72h\nHair: 90d',
        },
        {
            drug: 'Marijuana (THC)',
            type: 'Confirmatory',
            urine: '10',
            blood: '0.5–1',
            saliva: '1–2',
            hair: '0.05–0.5',
            detection: '',
        },
        {
            drug: 'Cocaine',
            type: 'Screening',
            urine: '150',
            blood: '50',
            saliva: '10–30',
            hair: '0.5–1.0',
            detection: 'Urine: 2–4d\nBlood: 12–48h\nSaliva: 1–2d\nHair: 90d',
        },
        {
            drug: 'Cocaine',
            type: 'Confirmatory',
            urine: '100',
            blood: '20',
            saliva: '10',
            hair: '0.1–0.5',
            detection: '',
        },
        {
            drug: 'Opiates',
            type: 'Screening',
            urine: '2000',
            blood: '300',
            saliva: '40–80',
            hair: '1.0–2.0',
            detection: 'Urine: 2–4d\nBlood: 6–12h\nSaliva: 1–2d\nHair: 90d',
        },
        {
            drug: 'Opiates',
            type: 'Confirmatory',
            urine: '200',
            blood: '50',
            saliva: '10–20',
            hair: '0.2–0.5',
            detection: '',
        },
        {
            drug: 'Amphetamines',
            type: 'Screening',
            urine: '500',
            blood: '200',
            saliva: '50–100',
            hair: '0.2–0.5',
            detection: 'Urine: 1–3d\nBlood: 4–6h\nSaliva: 1d\nHair: 90d',
        },
        {
            drug: 'Amphetamines',
            type: 'Confirmatory',
            urine: '250',
            blood: '100',
            saliva: '25–50',
            hair: '0.05–0.2',
            detection: '',
        },
        {
            drug: 'Benzodiazepines',
            type: 'Screening',
            urine: '300',
            blood: '50',
            saliva: '5–10',
            hair: '0.1–0.5',
            detection: 'Urine: 3–7d\nBlood: 6–12h\nSaliva: 1–2d\nHair: 90d',
        },
        {
            drug: 'Benzodiazepines',
            type: 'Confirmatory',
            urine: '150',
            blood: '25',
            saliva: '2–5',
            hair: '0.05–0.2',
            detection: '',
        },
        {
            drug: 'Methadone',
            type: 'Screening',
            urine: '300',
            blood: '100',
            saliva: '20–40',
            hair: '0.1–0.3',
            detection: 'Urine: 2–4d\nBlood: 12–24h\nSaliva: 1–2d\nHair: 90d',
        },
        {
            drug: 'Methadone',
            type: 'Confirmatory',
            urine: '150',
            blood: '50',
            saliva: '10–20',
            hair: '0.05–0.1',
            detection: '',
        },
        {
            drug: 'PCP (Phencyclidine)',
            type: 'Screening',
            urine: '25',
            blood: '5',
            saliva: '1–2',
            hair: '0.1–0.2',
            detection: 'Urine: 7–14d\nBlood: 12–24h\nSaliva: 1–2d\nHair: 90d',
        },
        {
            drug: 'PCP (Phencyclidine)',
            type: 'Confirmatory',
            urine: '10',
            blood: '2',
            saliva: '0.5–1',
            hair: '0.05–0.1',
            detection: '',
        },
        {
            drug: 'Barbiturates',
            type: 'Screening',
            urine: '300',
            blood: '100',
            saliva: '5–15',
            hair: '0.2–0.5',
            detection: 'Urine: 1–7d\nBlood: 6–12h\nSaliva: 1–2d\nHair: 90d'
        },
        {
            drug: 'Barbiturates',
            type: 'Confirmatory',
            urine: '150',
            blood: '50',
            saliva: '2–5',
            hair: '0.05–0.1',
            detection: ''
        },
        {
            drug: 'Synthetic Cannabinoids',
            type: 'Screening',
            urine: '5',
            blood: '1',
            saliva: '0.5–1.0',
            hair: '0.05–0.2',
            detection: 'Urine: 1–3d\nBlood: 12–24h\nSaliva: 1d\nHair: 90d'
        },
        {
            drug: 'Synthetic Cannabinoids',
            type: 'Confirmatory',
            urine: '2.5',
            blood: '0.5',
            saliva: '0.25–0.5',
            hair: '0.01–0.05',
            detection: ''
        }
    ];

    const itemsPerPage = 6;
    const [currentPage, setCurrentPage] = useState(1);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedData = drugTableData.slice(startIndex, startIndex + itemsPerPage);

    const totalPages = Math.ceil(drugTableData.length / itemsPerPage);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);
    return (
        <>
            <BreadCrumb
                breadCrumbTitle={'Service Details'}
                breadCrumbIcon={<FaArrowRightLong />}
                breadCrumbLink={'Alcohol And Drug Medical'}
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
                                Confidential Alcohol and Drug Testing
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our alcohol and drug testing services provide a quick, reliable, and discreet way to check for substances, whether for personal peace of mind, workplace compliance, or health assessments.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                What is Alcohol and Drug Testing?
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Alcohol and drug testing involves analyzing samples (e.g., urine, blood, or saliva) to detect recent or ongoing substance use. These tests are often essential for safety in certain workplaces, compliance with regulations, or personal health monitoring.
                            </p>
                            <h2
                                className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our Alcohol and Drug Testing Services
                            </h2>
                            <ul className='font-AlbertSans text-TextColor2-0 list-disc mt-3 mb-0 '
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                <li>Pre-Employment & Workplace Testing: Ensuring a safe, compliant, and productive work environment.</li>
                                <li>Personal Testing: Confidential testing for individuals who want to check their status without involving employers.</li>
                                <li>Rapid Results: Fast, accurate results with various testing options to fit your needs</li>
                                <li>DOT-Compliant Testing: For transportation and safety-sensitive industries, meeting all Department of Transportation (DOT) standards.</li>
                                <h2
                                    className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-8'
                                    data-aos='fade-up'
                                    data-aos-duration='500'
                                >
                                    Why Choose Our Alcohol and Drug Testing?
                                </h2>
                                <li>Quick & Discreet: We respect your privacy, delivering results efficiently with confidentiality.</li>
                                <li>Reliable Results: Trusted testing methods for accuracy you can rely on.</li>
                                <li>Professional Guidance: Supportive staff available to discuss results and next steps if needed.</li>
                            </ul>
                            <h2
                                className='font-AlbertSans font-bold text-[24px] text-HeadingColor-0 capitalize mt-8'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Take Control of Health & Compliance
                            </h2>
                            <p
                                className='font-AlbertSans text-TextColor2-0 mt-5'
                                data-aos='fade-up'
                                data-aos-duration='500'
                            >
                                Our professional alcohol and drug testing services help you maintain safety, meet standards, and make informed decisions. Schedule a test today for accurate, confidential results and peace of mind.
                            </p>
                            <div className="overflow-auto mt-10 rounded-xl border border-gray-300 bg-BodyBg2-0 mb-6 shadow-md">
                                <table className="min-w-full text-sm text-left text-gray-700 font-AlbertSans">
                                    <thead className="bg-PrimaryColor-0 text-white text-[14px]">
                                        <tr>
                                            <th className="px-4 py-3">Drug</th>
                                            <th className="px-4 py-3">Cutoff Type</th>
                                            <th className="px-4 py-3">Urine (ng/mL)</th>
                                            <th className="px-4 py-3">Blood (ng/mL)</th>
                                            <th className="px-4 py-3">Saliva (ng/mL)</th>
                                            <th className="px-4 py-3">Hair (pg/mg)</th>
                                            <th className="px-4 py-3">Detection Window</th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-[13px] divide-y divide-gray-200">
                                        {paginatedData.map((row, index) => (
                                            <tr key={index}>
                                                <td className="px-4 py-3 font-medium">{row.drug}</td>
                                                <td className="px-4 py-3">{row.type}</td>
                                                <td className="px-4 py-3">{row.urine}</td>
                                                <td className="px-4 py-3">{row.blood}</td>
                                                <td className="px-4 py-3">{row.saliva}</td>
                                                <td className="px-4 py-3">{row.hair}</td>
                                                <td className="px-4 py-3 whitespace-pre-line">{row.detection}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className="flex justify-center items-center gap-6 p-4">
                                    <button
                                        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                        disabled={currentPage === 1}
                                        className="text-xl px-4 py-0  text-PrimaryColor-0 rounded disabled:opacity-50"
                                    >
                                        ←
                                    </button>
                                    <span className="text-gray-700">Page {currentPage} of {totalPages}</span>
                                    <button
                                        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                        disabled={currentPage === totalPages}
                                        className="text-xl px-4 py-0 text-PrimaryColor-0 rounded disabled:opacity-50"
                                    >
                                        →
                                    </button>
                                </div>
                            </div>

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
                                                    Sexual Health Screen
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
                                                    All Blood Test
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
                                    const Service = subServices.find(service => service.key === "Alcohol_and_Drug_Tests");
                                    return (
                                        <h6 className='font-AlbertSans font-medium text-lg text-white mt-9 mb-2'>
                                            Alcohol & Medical drugs – ONLY <span className='text-xl font-bold'> £{Service?.price}</span>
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

export default AlcoholAndDrugServiceDetails;

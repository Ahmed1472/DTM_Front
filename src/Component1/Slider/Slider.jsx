import serviceShape from '/images/srvce-shp.png';
import { Link } from 'react-router-dom';
import { GoArrowRight } from 'react-icons/go';
import { LuArrowUpRight } from 'react-icons/lu';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import driverde from '/images/driverde.jpg';
import Taxide from '/images/Taxide.jpg';
import Ambulancede from '/images/ambulancede.jpg';
import HGVde from '/images/HGVde.jpg';
import motorde from '/images/motorde.jpg';
import scubade from '/images/scubade.jpg';
import boxingde from '/images/boxingde.jpg';
import horsede from '/images/horsede.jpg';
import fitToFlyde from '/images/fitToFlyde.jpg';
import vaccinede from '/images/vaccinede.jpg';
import IVde from '/images/IVde.jpg';
import vitB12de from '/images/vitB12de.jpg';
import sportde from '/images/sportde.jpg';
import chiropracticde from '/images/chiropracticde.jpg';
import sexualde from '/images/sexualde.jpg';
import bloodde from '/images/bloodde.jpg';
import drugde from '/images/drugde.jpg';
import exercisede from '/images/exercisede.jpg';
import skyde from '/images/skyde.jpg';
import cuppingde from '/images/cuppingde.jpg';
import ServiceCard from '../Service/ServiceCard';
import ServiceNavigation from '../Service/ServiceNavigation';
import SliderCard from '../SliderCard/SliderCard';

const ServiceData = [
    {
        id: 1,
        serviceThumb: driverde,
        serviceShape: serviceShape,
        serviceSubTitle: 'Driving Medics',
        serviceTitle: 'Driver Medicals',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
    {
        id: 2,
        serviceThumb: Taxide,
        serviceShape: serviceShape,
        serviceSubTitle: 'Driving Medics',
        serviceTitle: 'Taxi Medicals',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
    {
        id: 3,
        serviceThumb: Ambulancede,
        serviceShape: serviceShape,
        serviceSubTitle: 'Driving Medics',
        serviceTitle: 'Ambulance Medicals',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
    {
        id: 4,
        serviceThumb: HGVde,
        serviceShape: serviceShape,
        serviceSubTitle: 'Driving Medics',
        serviceTitle: 'HGV/LGV Medicals',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
    {
        id: 5,
        serviceThumb: motorde,
        serviceShape: serviceShape,
        serviceSubTitle: 'Sport',
        serviceTitle: 'Motor Sports',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
    {
        id: 6,
        serviceThumb: boxingde,
        serviceShape: serviceShape,
        serviceSubTitle: 'Sport',
        serviceTitle: 'Boxing Medical',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
    {
        id: 7,
        serviceThumb: scubade,
        serviceShape: serviceShape,
        serviceSubTitle: 'Sport',
        serviceTitle: 'Scuba Diving',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
    {
        id: 8,
        serviceThumb: skyde,
        serviceShape: serviceShape,
        serviceSubTitle: 'Sport',
        serviceTitle: 'Sky Diving',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
    {
        id: 9,
        serviceThumb: horsede,
        serviceShape: serviceShape,
        serviceSubTitle: 'Sport',
        serviceTitle: 'Horse Riding',
        serviceUrl: '/',
        btnIcon: <LuArrowUpRight />,
    },
];

const Service = () => {
    const settings = {
        loop: true,
        spaceBetween: 30,
        speed: 500,
        initialSlide: 1,
        autoplay: true,
        breakpoints: {
            320: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 3,
            },
            1400: {
                slidesPerView: 5,
            },
        },
    };

    const pagination = {
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + ' pagination-bullet"></span>';
        },
    };
    return (
        <section className='service px-5 2xl:px-20 bg-Secondarycolor-0 bg-cover bg-bottom bg-no-repeat py-[120px] relative'>
            <div className='relative z-10 mt-[60px] before:absolute before:z-40 before:left-[25px] before:bottom-[302px] before:rotate-0 before:w-[2px] 2xl:before:h-[170px] before:bg-gradient-to-t before:from-PrimaryColor-0 before:to-transparent'>
                <Swiper
                    {...settings}
                    pagination={pagination}
                    modules={[Pagination, Autoplay]}
                >

                    {ServiceData.map(
                        ({
                            id,
                            serviceThumb,
                            serviceShape,
                            serviceSubTitle,
                            serviceTitle,
                            serviceUrl,
                            btnIcon,
                        }) => {
                            return (
                                <SwiperSlide key={id}>
                                    <div
                                        className='pb-[60px] service-box'
                                        data-aos='fade-up'
                                        data-aos-duration='1000'
                                    >
                                        <SliderCard
                                            serviceThumb={serviceThumb}
                                            serviceShape={serviceShape}
                                            serviceSubTitle={serviceSubTitle}
                                            serviceTitle={serviceTitle}
                                            serviceUrl={serviceUrl}
                                            btnIcon={btnIcon}
                                        />
                                    </div>
                                </SwiperSlide>
                            );
                        }
                    )}
                    <ServiceNavigation />
                </Swiper>
            </div>
        </section>
    );
};

export default Service;

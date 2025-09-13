import ServiceCard from './ServiceCard';
import serviceShape from '/images/srvce-shp.png';
import { Link } from 'react-router-dom';
import { GoArrowRight } from 'react-icons/go';
import { LuArrowUpRight } from 'react-icons/lu';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import ServiceNavigation from './ServiceNavigation';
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
  {
    id: 10,
    serviceThumb: fitToFlyde,
    serviceShape: serviceShape,
    serviceSubTitle: 'Travel',
    serviceTitle: 'Fit To Fly',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 11,
    serviceThumb: vaccinede,
    serviceShape: serviceShape,
    serviceSubTitle: 'Travel',
    serviceTitle: 'Travel Vaacines',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 12,
    serviceThumb: IVde,
    serviceShape: serviceShape,
    serviceSubTitle: 'Health and Wellbeing',
    serviceTitle: 'Iv Drips',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 13,
    serviceThumb: vitB12de,
    serviceShape: serviceShape,
    serviceSubTitle: 'Health and Wellbeing',
    serviceTitle: 'B12 Injections',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 14,
    serviceThumb: cuppingde,
    serviceShape: serviceShape,
    serviceSubTitle: 'Health and Wellbeing',
    serviceTitle: 'Cupping Therapy',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 15,
    serviceThumb: sportde,
    serviceShape: serviceShape,
    serviceSubTitle: 'Health and Wellbeing',
    serviceTitle: 'Sports Massage',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 16,
    serviceThumb: chiropracticde,
    serviceShape: serviceShape,
    serviceSubTitle: 'Health and Wellbeing',
    serviceTitle: 'Chiropractic',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 17,
    serviceThumb: sexualde,
    serviceShape: serviceShape,
    serviceSubTitle: 'Tests',
    serviceTitle: 'Sexual Health',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 18,
    serviceThumb: bloodde,
    serviceShape: serviceShape,
    serviceSubTitle: 'Tests',
    serviceTitle: 'Blood Tests',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 19,
    serviceThumb: drugde,
    serviceShape: serviceShape,
    serviceSubTitle: 'Tests',
    serviceTitle: 'Alcohol and Drug',
    serviceUrl: '/',
    btnIcon: <LuArrowUpRight />,
  },
  {
    id: 20,
    serviceThumb: exercisede,
    serviceShape: serviceShape,
    serviceSubTitle: 'Tests',
    serviceTitle: 'Exercise ECG',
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
      <div className='grid grid-cols-12 md:items-center border-b border-BorderColor2-0 pb-7 gap-7 lg:gap-0'>
        <div
          className='col-span-12 md:col-span-6 lg:col-span-4'
          data-aos='fade-right'
          data-aos-duration='1000'
        >
          <h1 className='font-AlbertSans font-bold uppercase text-white text-xl leading-[30px] sm:text-3xl sm:leading-[40px] md:text-[40px] md:leading-[50px] lg:text-[34px] lg:leading-[44px] xl:text-[48px] xl:leading-[58px] 2xl:text-[60px] 2xl:leading-[70px]'>
            Provide <br />
            Best Services
          </h1>
        </div>
        <div
          className='col-span-12 md:col-span-6 lg:col-span-5 flex justify-start lg:justify-center'
          data-aos='fade-down'
          data-aos-duration='1000'
        >
          <p className='font-DMSans text-lg text-TextColor-0'>
            Enthusiastically orchestrate competitive e-services whereas superior{' '}
            <br className='hidden 2xl:block' />
            Conveniently disintermediate innovative solutions through impactfuls{' '}
            <br className='hidden 2xl:block' />
            tailers without seamless markets network .
          </p>
        </div>
        <div
          className='col-span-12 lg:col-span-3 flex lg:justify-end'
          data-aos='fade-left'
          data-aos-duration='1000'
        >
          <Link to={'/service_details'}>
            <button className='primary-btn mt-3 px-8'>
              View All Services
              <GoArrowRight
                size={'22'}
                className='-rotate-45'
              />
            </button>
          </Link>
        </div>
      </div>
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
                    <ServiceCard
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

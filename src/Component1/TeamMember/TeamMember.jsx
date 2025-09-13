import teamThumb from '/images/team.jpg';
import teamThumb2 from '/images/team2.jpg';
import teamThumb3 from '/images/team3.jpg';
import headeche from '/images/headeche.png';
import Dehydration from '/images/Dehydration.png';
import Detox from '/images/Detox.png';
import Hair from '/images/Hair.png';
import hangover from '/images/hangover.png';
import myers from '/images/myers.png';
import NAD from '/images/NAD.png';
import Performance from '/images/Performance.png';
import Skin from '/images/Skin.png';
import TeamCard from './TeamCard';
import CountUp from 'react-countup';
import circleShape from '/images/crcle-bg.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { EffectCoverflow, Pagination } from 'swiper/modules';
const teamData = [
  {
    id: 1,
    teamThumb: Detox,
    title: 'Detox',
    teamTitle: 'Flush Out the Bad, Embrace the Good',
    teamSubTitle: `Rid your body of toxins, restore balance, and support liver function with this revitalizing IV therapy.  Perfect for recovering from stress, travel, or overindulgence—whether it's from late nights, rich foods, or anything that’s left you feeling off balance. Feel refreshed, recharged, and back to your best.`,
  },
  {
    id: 2,
    teamThumb: Performance,
    title: 'Performance',
    teamTitle: 'Recharge & Conquer Your Day',
    teamSubTitle: `Packed with B12, amino acids, and electrolytes to fight fatigue, enhance focus, and boost stamina. This powerful IV drip restores energy at the cellular level, improves mental clarity, and helps you push through even the busiest days. Whether you're tackling a demanding workload, recovering from burnout, or preparing for peak performance, feel revitalized instantly and stay at your best.`,
  },
  {
    id: 3,
    teamThumb: Hair,
    title: 'Hair',
    teamTitle: 'Stronger, Healthier Hair from Within',
    teamSubTitle: `Packed with biotin, amino acids, and essential nutrients to nourish your hair from the inside out. This IV drip supports growth, strengthens strands, and enhances shine while also promoting scalp health. Ideal for thinning, brittle, or damaged hair, helping you achieve fuller, healthier locks with long-lasting results.`,
  },
  {
    id: 4,
    teamThumb: hangover,
    title: 'Hangover',
    teamTitle: 'Recover, Reset, and Go Again',
    teamSubTitle: `Had one too many? Whether you indulged a little too much, have an early start, or need to make the most of your holiday, this IV drip rapidly rehydrates, restores lost nutrients, eliminate headaches and fights nausea—so you can bounce back fast and take on the day.`,
  },
  {
    id: 5,
    teamThumb: headeche,
    title: 'Headache',
    teamTitle: 'Headache Gone, Day Back On',
    teamSubTitle: `Fast relief from migraines and tension headaches with hydration, electrolytes, and anti-inflammatory support. This IV drip helps reduce inflammation, ease muscle tension, and restore essential nutrients to get you back to feeling your best—whether you're battling a migraine, stress-induced headache, or dehydration-related discomfort.`,
  },
  {
    id: 6,
    teamThumb: Dehydration,
    title: 'Dehydration',
    teamTitle: 'Instant Refresh & Replenish',
    teamSubTitle: `Beat dehydration with rapid IV hydration, restoring your energy and balance in minutes. Whether you're recovering from travel, illness, intense workouts, or simply need a quick pick-me-up, this drip replenishes essential fluids and electrolytes to keep you feeling your best.`,
  },
  {
    id: 7,
    teamThumb: myers,
    title: 'Myers',
    teamTitle: 'Your All-in-One Wellness Solution',
    teamSubTitle: `A powerful blend of vitamins and minerals that work together to boost immunity, enhance energy, and promote overall well-being. Ideal for regular health maintenance, this infusion helps combat chronic fatigue, alleviate migraines, and reduce stress. Experience revitalized energy and a strengthened immune system, helping you feel your best every day!`,
  },
  {
    id: 8,
    teamThumb: NAD,
    title: 'NAD',
    teamTitle: 'Turn Back The Clock, Defy Time, Enhance Your Life',
    teamSubTitle: `Experience the pinnacle of wellness with our NAD+, a one-of-a-kind IV drip designed for those seeking unmatched cellular repair, renewed energy and combat the effects of aging. This premium treatment works at the cellular level to enhance brain function, accelerate metabolism, and support longevity, giving you a more vibrant, youthful appearance and mindset. NAD+ works at the cellular level to restore and rejuvenate your body for optimal health and peak mental clarity. Whether you're looking to elevate performance, reverse the signs of aging, or unlock your body’s full potential, NAD+ is the ultimate infusion for achieving peak health and vitality.`,
  },
  {
    id: 9,
    teamThumb: Skin,
    title: 'Skin',
    teamTitle: 'Youthful Skin Starts Here',
    teamSubTitle: `Deeply hydrate and nourish your skin with a powerful blend of antioxidants, vitamins, and collagen-boosting nutrients. This IV drip helps restore elasticity, fight dullness, and promote a youthful, radiant glow—so you look as refreshed as you feel.`,
  },
  // {
  //   id: 10,
  //   teamThumb: teamThumb2,
  //   teamTitle: 'James E. Huey',
  //   teamSubTitle: 'Dentist',
  // },
];

const TeamMember = () => {
  const settings = {
    loop: true,
    spaceBetween: 30,
    speed: 1000,
    initialSlide: 0,
    centeredSlides: true,
    autoplay: true,
    effect: 'coverflow',
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: false,
    },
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
        slidesPerView: 3,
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
    <section className='team-members pb-28 relative z-10 bg-BodyBg-0 overflow-hidden pt-[106px]'>
      <div className='Container'>
        <div className='grid grid-cols-1 gap-8 md:items-center md:grid-cols-2 border-b border-BorderColor3-0 pb-7'>
          <div
            data-aos='fade-up'
            data-aos-duration='1000'
          >
            <h1 className='font-AlbertSans font-bold uppercase text-HeadingColor-0 text-lg leading-[30px] sm:text-2xl sm:leading-[40px] md:text-[30px] md:leading-[50px] lg:text-[40px] lg:leading-[60px] xl:text-[52px] xl:leading-[62px] 2xl:text-[60px] 2xl:leading-[70px]'>
              IV DRIPS
            </h1>
          </div>
        </div>
        <div
          className='mt-10'
          data-aos='fade-up'
          data-aos-duration='1000'
        >
          <Swiper
            {...settings}
            pagination={pagination}
            modules={[EffectCoverflow, Pagination]}
          >
            {teamData.map(
              ({
                id,
                teamThumb,
                title,
                teamTitle,
                teamSubTitle,
              }) => {
                return (
                  <SwiperSlide key={id}>
                    <div className='pb-[60px] pt-5'>
                      <TeamCard
                        teamThumb={teamThumb}
                        title={title}
                        teamTitle={teamTitle}
                        teamSubTitle={teamSubTitle}
                      />
                    </div>
                  </SwiperSlide>
                );
              }
            )}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default TeamMember;

import About from '../../Component1/About/About';
import Appointment from '../../Component1/Appointment/Appointment';
import Banner from '../../Component1/Banner/Banner';
import Blog from '../../Component1/Blog/Blog';
import Brand from '../../Component1/Brand/Brand';
import ContentSlider from '../../Component1/ContentSlider/ContentSlider';
import Counter from '../../Component1/Counter/Counter';
import Feature from '../../Component1/Feature/Feature';
import Map from '../../Component1/Map/map';
import Service from '../../Component1/Service/Service';
import Subscribe from '../../Component1/Subscribe/Subscribe';
import TeamMember from '../../Component1/TeamMember/TeamMember';
import Testimonial from '../../Component1/Testimonial/Testimonial';


const Home1 = () => {
  return (
    <>
      <Banner />
      <Counter />
      <About />
      {/* <Feature /> */}
      <ContentSlider />
      <Service />
      {/* <Appointment /> */}
      {/* <TeamMember /> */}
      <Map />
      <Testimonial />
      {/* <Brand /> */}
      {/* <Blog /> */}
      <Subscribe />
    </>
  );
};

export default Home1;

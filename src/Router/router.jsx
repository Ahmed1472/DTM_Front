import Main from '../Main/Main';
import Home1 from '../Pages/Home1/Home1';
import ErrorPage from '../Shared/ErrorPage/ErrorPage';
import Home2 from '../Pages/Home2/Home2';
import Main2 from '../Main/Main2';
import Main3 from '../Main/Main3';
import Home3 from '../Pages/Home3/Home3';
import AboutInner from '../Pages/InnerPage/AboutInner/AboutInner';
import ProjectDetails from '../Pages/InnerPage/ProjectDetails/ProjectDetails';
import ServiceInner from '../Pages/InnerPage/ServiceInner/ServiceInner';
import BlogDetails from '../Pages/InnerPage/BlogDetails/BlogDetails';
import ServiceDetails from '../Pages/InnerPage/ServiceDetails/ServiceDetails';
import BlogGrid from '../Pages/InnerPage/BlogGrid/BlogGrid';
import ContactInner from '../Pages/InnerPage/ContactInner/ContactInner';
import TeamInner from '../Pages/InnerPage/TeamInner/TeamInner';
import AppointmentInner from '../Pages/InnerPage/Appointment/AppointmentInner';
import ProjectInner from '../Pages/InnerPage/ProjectInner/ProjectInner';
import TestimonialInner from '../Pages/InnerPage/TestimonialInner/TestimonialInner';
import FaqInner from '../Pages/InnerPage/Faq/FaqInner';
import TeamDetails from '../Pages/InnerPage/TeamDetails/TeamDetails';
import BlogLeftSidebar from '../Pages/InnerPage/BlogLeftSidebar/BlogLeftSidebar';
import BlogRightSidebar from '../Pages/InnerPage/BlogRightSidebar/BlogRightSidebar';
import { createBrowserRouter } from 'react-router-dom';
import Main4 from '../Main/Main4';
import TaxiMedicalServiceDetails from '../Pages/InnerPage/ServiceDetails/TaxiMedicalServiceDetails';
import AmbulanceMedicalServiceDetails from '../Pages/InnerPage/ServiceDetails/AmbulanceMedicalServiceDetails';
import HGV_LGVServiceDetails from '../Pages/InnerPage/ServiceDetails/HGV_LGVServiceDetails';
import MotorSportsServiceDetails from '../Pages/InnerPage/ServiceDetails/MotorSportsServiceDetails';
import BoxingMedicalServiceDetails from '../Pages/InnerPage/ServiceDetails/BoxingMedicalServiceDetails';
import ScubaDivingServiceDetails from '../Pages/InnerPage/ServiceDetails/ScubaDivingServiceDetails';
import HorseRidingServiceDetails from '../Pages/InnerPage/ServiceDetails/HorseRidingServiceDetails';
import SkyDivingServiceDetails from '../Pages/InnerPage/ServiceDetails/SkyDivingServiceDetails';
import FitToFlyServiceDetails from '../Pages/InnerPage/ServiceDetails/FitToFlyServiceDetails';
import TravelVaccineServiceDetails from '../Pages/InnerPage/ServiceDetails/TravelVaccineServiceDetails';
import IVDripsServiceDetails from '../Pages/InnerPage/ServiceDetails/IVDripsServiceDetails';
import VitInjectionServiceDetails from '../Pages/InnerPage/ServiceDetails/VitInjectionServiceDetails';
import CuppingTherapyServiceDetails from '../Pages/InnerPage/ServiceDetails/CuppingTherapyServiceDetails';
import SportsMassageServiceDetails from '../Pages/InnerPage/ServiceDetails/SportsMassageServiceDetails';
import ChiropracticServiceDetails from '../Pages/InnerPage/ServiceDetails/ChiropracticServiceDetails';
import SexualHealthServiceDetails from '../Pages/InnerPage/ServiceDetails/SexualHealthServiceDetails';
import AllBloodTestServiceDetails from '../Pages/InnerPage/ServiceDetails/AllBloodTestServiceDetails';
import AlcoholAndDrugServiceDetails from '../Pages/InnerPage/ServiceDetails/AlcoholAndDrugServiceDetails';
import ExerciseEcgServiceDetails from '../Pages/InnerPage/ServiceDetails/ExerciseEcgServiceDetails';
import AdminPanel from '../Component1/AdminPanel/Admin';
import AdminRoute from '../Component1/routes/AdminRoute';
import AdminLogin from '../Component1/AdminPanel/AdminLogin';
import BookingDetails from '../Component1/AdminPanel/BookingDetails';
import CircumcisionServiceDetails from '../Pages/InnerPage/ServiceDetails/CircumcisionServiceDetails';
// import { ServiceProvider } from '../ContextProviders/ServiceContext';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Main />,
    children: [{ path: '', element: <Home1 /> }],
  },
  {
    path: '/home2',
    element: <Main2 />,
    children: [{ path: '', element: <Home2 /> }],
  },
  {
    path: '/home3',
    element: <Main3 />,
    children: [{ path: '', element: <Home3 /> }],
  },
  {
    path: '/',
    element: <Main4 />,
    children: [
      { path: '', element: <Home1 /> },
      { path: 'about', element: <AboutInner /> },
      { path: 'project_details', element: <ProjectDetails /> },
      { path: 'service', element: <ServiceInner /> },
      /** Sub Screens of All Service Details */
      { path: 'service_details', element: <ServiceDetails /> },
      { path: 'TaxiMedicalServiceDetails', element: <TaxiMedicalServiceDetails /> },
      { path: 'AmbulanceMedicalServiceDetails', element: <AmbulanceMedicalServiceDetails /> },
      { path: 'HGV_LGVServiceDetails', element: <HGV_LGVServiceDetails /> },
      { path: 'MotorSportsServiceDetails', element: <MotorSportsServiceDetails /> },
      { path: 'BoxingMedicalServiceDetails', element: <BoxingMedicalServiceDetails /> },
      { path: 'ScubaDivingServiceDetails', element: <ScubaDivingServiceDetails /> },
      { path: 'HorseRidingServiceDetails', element: <HorseRidingServiceDetails /> },
      { path: 'SkyDivingServiceDetails', element: <SkyDivingServiceDetails /> },
      { path: 'FitToFlyServiceDetails', element: <FitToFlyServiceDetails /> },
      { path: 'TravelVaccineServiceDetails', element: <TravelVaccineServiceDetails /> },
      { path: 'IVDripsServiceDetails', element: <IVDripsServiceDetails /> },
      { path: 'VitInjectionServiceDetails', element: <VitInjectionServiceDetails /> },
      { path: 'CuppingTherapyServiceDetails', element: <CuppingTherapyServiceDetails /> },
      { path: 'SportsMassageServiceDetails', element: <SportsMassageServiceDetails /> },
      { path: 'ChiropracticServiceDetails', element: <ChiropracticServiceDetails /> },
      { path: 'SexualHealthServiceDetails', element: <SexualHealthServiceDetails /> },
      { path: 'AllBloodTestServiceDetails', element: <AllBloodTestServiceDetails /> },
      { path: 'AlcoholAndDrugServiceDetails', element: <AlcoholAndDrugServiceDetails /> },
      { path: 'ExerciseEcgServiceDetails', element: <ExerciseEcgServiceDetails /> },
      { path: 'CircumcisionServiceDetails', element: <CircumcisionServiceDetails /> },
      /** End Sub Screen Details */
      { path: 'project', element: <ProjectInner /> },
      { path: 'testimonial', element: <TestimonialInner /> },
      { path: 'team', element: <TeamInner /> },
      { path: 'team_details', element: <TeamDetails /> },
      { path: 'blog_grid', element: <BlogGrid /> },
      { path: 'blog_left_sidebar', element: <BlogLeftSidebar /> },
      { path: 'blog_right_sidebar', element: <BlogRightSidebar /> },
      { path: 'blog_details', element: <BlogDetails /> },
      { path: 'appointment', element: <AppointmentInner /> },
      { path: 'faqs', element: <FaqInner /> },
      { path: 'contact', element: <ContactInner /> },
    ],
  },
  {
    path: '/admin',
    children: [
      { path: 'login', element: <AdminLogin /> },
      {
        path: 'dashboard',
        element: (
          <AdminRoute>
            {/* <ServiceProvider> */}
            <AdminPanel />
            {/* </ServiceProvider> */}
          </AdminRoute>
        ),
      },
    ],
  },
  { path: '*', errorElement: <ErrorPage /> },
  { path: '/admin/booking/:id', element: <BookingDetails /> }
]);

export default router;

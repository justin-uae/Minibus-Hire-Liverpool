import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CompletePage from './Pages/Home';
import TaxiOptions from './Pages/TaxiOptions';

import Navbar from './Components/Navbar';
import NotFound from './Components/NotFound';
// import Login from './Pages/LoginPage';
// import Register from './Pages/RegisterPage';
import Contact from './Pages/ContactPage';
import AboutUs from './Pages/AboutUsPage';
import Footer from './Components/Footer';
import { store } from './store/store';
import { Provider } from 'react-redux';
import ScrollToTop from './Components/ScrollToTop';
import OurFleet from './Pages/OurFleet';
import CarRentalDetails from './Pages/CarRentalDetails';
import CarRentalOptions from './Pages/CarRentalOptions';
import CoachHireServices from './Pages/CoachHireServices';
import MinibusHireServices from './Pages/MinibusHireServices';
import BlogListing from './Pages/BlogListing';
import StaticBlogPage from './Pages/StaticBlogPage';
import TermsAndConditions from './Pages/Termsandconditions';
import PrivacyPolicy from './Pages/PrivacyPolicy';
import { WhatsAppButton } from './Components/WhatsAppButton';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <ScrollToTop />
        <Navbar />
        <div className="App">
          <Routes>
            <Route path="/" element={<CompletePage />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact-us" element={<Contact />} />
            {/* <Route path="/login" element={<Login />} /> */}
            {/* <Route path="/register" element={<Register />} /> */}
            <Route path="/minibus-fleet" element={<OurFleet />} />
            <Route path="/transport-options" element={<TaxiOptions />} />
            <Route path="/car-rental-options" element={<CarRentalOptions />} />
            <Route path="/car-rental/:carId" element={<CarRentalDetails />} />
            <Route path="/coachhire" element={<CoachHireServices />} />
            <Route path="/minibus" element={<MinibusHireServices />} />
            <Route path="/blogs" element={<BlogListing />} />

            {/* ── Static blog pages ── */}
            <Route path="/coach-hire" element={<StaticBlogPage slug="coach-hire" />} />
            <Route path="/minibus-hire" element={<StaticBlogPage slug="minibus-hire" />} />
            <Route path="/airport-minibus" element={<StaticBlogPage slug="airport-minibus" />} />
            <Route path="/self-driving-minibus" element={<StaticBlogPage slug="self-driving-minibus" />} />

            {/* ── Coach Hire Location Pages ── */}
            <Route path="/altrincham-coach-hire" element={<StaticBlogPage slug="altrincham-coach-hire" />} />
            <Route path="/ashton-in-makerfield-coach-hire" element={<StaticBlogPage slug="ashton-in-makerfield-coach-hire" />} />
            <Route path="/ashton-under-lyne-coach-hire" element={<StaticBlogPage slug="ashton-under-lyne-coach-hire" />} />
            <Route path="/bolton-coach-and-minibus-hire" element={<StaticBlogPage slug="bolton-coach-and-minibus-hire" />} />
            <Route path="/bowdon-coach-hire" element={<StaticBlogPage slug="bowdon-coach-hire" />} />
            <Route path="/bramhall-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="bramhall-coach-hire-and-minibus-hire" />} />
            <Route path="/bury-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="bury-coach-hire-and-minibus-hire" />} />
            <Route path="/carringto-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="carringto-coach-hire-and-minibus-hire" />} />
            <Route path="/delph-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="delph-coach-hire-and-minibus-hire" />} />
            <Route path="/denton-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="denton-coach-hire-and-minibus-hire" />} />
            <Route path="/didsbury-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="didsbury-coach-hire-and-minibus-hire" />} />
            <Route path="/dukinfield-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="dukinfield-coach-hire-and-minibus-hire" />} />
            <Route path="/eccles-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="eccles-coach-hire-and-minibus-hire" />} />
            <Route path="/failsworth-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="failsworth-coach-hire-and-minibus-hire" />} />
            <Route path="/farnworth-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="farnworth-coach-hire-and-minibus-hire" />} />
            <Route path="/hazel-grove-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="hazel-grove-coach-hire-and-minibus-hire" />} />
            <Route path="/heywood-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="heywood-coach-hire-and-minibus-hire" />} />
            <Route path="/horwich-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="horwich-coach-hire-and-minibus-hire" />} />
            <Route path="/hyde-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="hyde-coach-hire-and-minibus-hire" />} />
            <Route path="/irlam-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="irlam-coach-hire-and-minibus-hire" />} />
            <Route path="/leigh-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="leigh-coach-hire-and-minibus-hire" />} />
            <Route path="/littleborough-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="littleborough-coach-hire-and-minibus-hire" />} />
            <Route path="/marple-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="marple-coach-hire-and-minibus-hire" />} />
            <Route path="/middleton-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="middleton-coach-hire-and-minibus-hire" />} />
            <Route path="/milnrow-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="milnrow-coach-hire-and-minibus-hire" />} />
            <Route path="/mossley-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="mossley-coach-hire-and-minibus-hire" />} />
            <Route path="/oldham-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="oldham-coach-hire-and-minibus-hire" />} />
            <Route path="/orrell-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="orrell-coach-hire-and-minibus-hire" />} />
            <Route path="/prestwich-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="prestwich-coach-hire-and-minibus-hire" />} />
            <Route path="/radcliffe-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="radcliffe-coach-hire-and-minibus-hire" />} />
            <Route path="/ramsbottom-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="ramsbottom-coach-hire-and-minibus-hire" />} />
            <Route path="/rochdale-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="rochdale-coach-hire-and-minibus-hire" />} />
            <Route path="/romiley-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="romiley-coach-hire-and-minibus-hire" />} />
            <Route path="/royton-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="royton-coach-hire-and-minibus-hire" />} />
            <Route path="/sale-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="sale-coach-hire-and-minibus-hire" />} />
            <Route path="/swinton-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="swinton-coach-hire-and-minibus-hire" />} />
            <Route path="/timperley-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="timperley-coach-hire-and-minibus-hire" />} />
            <Route path="/tyldesley-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="tyldesley-coach-hire-and-minibus-hire" />} />
            <Route path="/urmston-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="urmston-coach-hire-and-minibus-hire" />} />
            <Route path="/salford-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="salford-coach-hire-and-minibus-hire" />} />
            <Route path="/walkden-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="walkden-coach-hire-and-minibus-hire" />} />
            <Route path="/stockport-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="stockport-coach-hire-and-minibus-hire" />} />
            <Route path="/stretford-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="stretford-coach-hire-and-minibus-hire" />} />
            <Route path="/wardle-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="wardle-coach-hire-and-minibus-hire" />} />
            <Route path="/westhoughton-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="westhoughton-coach-hire-and-minibus-hire" />} />
            <Route path="/whitefield-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="whitefield-coach-hire-and-minibus-hire" />} />
            <Route path="/wigan-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="wigan-coach-hire-and-minibus-hire" />} />
            <Route path="/worsley-coach-hire-and-minibus-hire" element={<StaticBlogPage slug="worsley-coach-hire-and-minibus-hire" />} />

            <Route path="/payment" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/termsandcondition" element={<TermsAndConditions />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
          </Routes>
          <Footer />
          <WhatsAppButton />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
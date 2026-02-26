import Footer from "../Share/Footer";

import Banner from "./Home/Banner";
import GetYourQuote from "./Home/GetYourQuote";
import OurExpertise from "./Home/OurExpertise";
import OurServices from "./Home/OurServices";
import WePartner from "./Home/WePartner";
import WhyChoose from "./Home/WhyChoose";


const Home = () => {
  return (
    <div>     
     <Banner/>
     <OurExpertise/>
     <OurServices/>
     <WePartner/>
      <WhyChoose/>
      <GetYourQuote/>
      <Footer/>
    </div>
  );
};

export default Home;
import CustomNavbar from './components/Navbar'; 
import Hero from './components/Hero';
import 'bootstrap/dist/css/bootstrap.min.css';
import About from './components/Pages/About';
import Services from './components/Pages/Services';
import Projects from './components/Pages/Projects';
import Customer from './components/Pages/Review';
import Career from './components/Pages/Career';
import Blog from './components/Pages/Blog';
import Gallery from './components/Pages/Gallery';
import Pricing from './components/Pages/Pricing';
import ContactAndFooter from './components/Pages/Contact';
import Tutorial from './components/Pages/Tutorial';


function App() {
  return (
    <div style={{ backgroundColor: '#0a0a0a', minHeight: '100vh' }}>
      <CustomNavbar />
      <Hero/>
      <About/>
      <Services/>
      <Pricing/>
      <Projects/>
       <Gallery/>
        <Blog/>
       <Customer/>
    <Career/>
    <ContactAndFooter/>
   <Tutorial/>
   
    </div>
  );
}

export default App;
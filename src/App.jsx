import CarRental from "./modules/CarRental"
import Cars from "./modules/Cars"
import Footer from "./modules/Footer"
import Header from "./modules/Header"
import Hero from "./modules/Hero/Hero"
import Instagram from "./modules/Instagram"
import MoreCar from "./modules/MoreCar"
import Service from "./modules/Service"


function App() {
  return (
    <>
     <Header/>
      <Hero/>
      <Cars/>
      <Instagram/>
      <MoreCar/>
      <Service/>
      <CarRental/>
      <Footer/>
    </>
  )
}

export default App

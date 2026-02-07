import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Heroimg1, Heroimg2, Heroimg3 } from '../../assets/images'; 

import 'swiper/css';
import 'swiper/css/navigation';
import "./hero.css";
import InputItem from '../../components/InputItem';
import { SearchIcon } from '../../assets/icons';


function Hero() {
    const list = [
        {id:1, bgImg:Heroimg1, title:"Compact cars", desc:"Rent cars as you are comfortable and where you are comfortable."},
        {id:2, bgImg:Heroimg2, title:"Sports cars", desc:"Rent cars as you are comfortable and where you are comfortable."},
        {id:3, bgImg:Heroimg3, title:"Vans", desc:"Rent cars as you are comfortable and where you are comfortable."}
    ]
  return (
    <>
    <section className='relative z-0'>
        <div className='container'>
      <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
        {list.map(item => (
            <SwiperSlide style={{backgroundImage:`url(${item.bgImg})`}} key={item.id}>
                <div className='text-center'>
                    <h2 className='text-white text-[36px] font-semibold'>{item.title}</h2>
                    <p className='text-white text-[16px] font-normal w-104 pt-2.5'>{item.desc}</p>
                </div>
            </SwiperSlide>
        ))}
      </Swiper>
        <InputItem placeholder={"Find the car of your dreams"}/>
        </div>
    </section>
    </>
  );
}

export default Hero

import { useState } from "react"
import { Img1, Img2, Img3, Img4, Img5, Img6 } from "../assets/images"
import Button from "../components/Button"
import CarItem from "../components/CarItem"

const Cars = () => {
    const cardNav = [
            {id:1, title:"Compact", carType:1},
            {id:2, title:"Sports cars", carType:2},
            {id:3, title:"Vans", carType:3}
        ]
        const sizeList = [
            {id:1, name:"Economy Car"},
            {id:2, name:"Compact Car"},
            {id:3, name:"Mid-size Car"},
            {id:4, name:"Mid-size SUV"},
            {id:5, name:"Full-size SUV"},
            {id:6, name:"Full-size Car"}
        ]
        const cars = [
            {id:1, name:"Ford Fiesta", sizeId:1, sizeName:"Economy Car", img:Img1, seats:"5 Seats", control:"Automatic", madeFrom:"21+ Years", fuel:"1-lit / 2.5 km", categoryId:1},
            {id:2, name:"Nissan Versa", sizeId:2, sizeName:"Compact Car", img:Img2, seats:"5 Seats", control:"Automatic", madeFrom:"21+ Years", fuel:"1-lit / 2.5 km",categoryId:1},
            {id:3, name:"Ford Fiesta", sizeId:3, sizeName:"Mid-size Car", img:Img3, seats:"5 Seats", control:"Automatic", madeFrom:"21+ Years", fuel:"1-lit / 2.5 km",categoryId:2},
            {id:4, name:"Ford Fiesta", sizeId:4, sizeName:"Mid-size SUV", img:Img4, seats:"5 Seats", control:"Automatic", madeFrom:"21+ Years", fuel:"1-lit / 2.5 km",categoryId:3},
            {id:5, name:"Ford Fiesta", sizeId:5, sizeName:"Full-size SUV", img:Img5, seats:"5 Seats", control:"Automatic", madeFrom:"21+ Years", fuel:"1-lit / 2.5 km",categoryId:3},
            {id:6, name:"Ford Fiesta", sizeId:6, sizeName:"Full-size Car", img:Img6, seats:"5 Seats", control:"Automatic", madeFrom:"21+ Years", fuel:"1-lit / 2.5 km",categoryId:1}
        ]

    
    const [activeCategory, setActiveCategory] = useState(null);

    const filteredCars = activeCategory ? cars.filter(car => car.categoryId === activeCategory): cars;  

    return (
        <section>
            <div className="container p-25!">
                <div className="flex flex-col items-center text-center">
                <h2 className="text-[#000000] text-[36px] font-semibold">Choose the car of your dreams</h2>
                <p className="text-[#555555] pt-2.5 text-[16px] leading-6 max-w-130">We provide our customers with the most incredible driving emotions.That is why there are only world-class cars in our fleet</p>
                </div>
                <div className="flex items-center justify-center pt-10! gap-4">
                     {cardNav.map(item => (<Button key={item.id} title={item.title} onClick={() => setActiveCategory(item.carType)} extraStyle={ activeCategory === item.carType ? "bg-[#299764] text-white" : "border border-slate-400 bg-transparent text-[#000000]!"} />))}
                </div>

                  <div className="flex flex-wrap m-auto w-300.25 gap-5 pt-6!">
                       {filteredCars.map(car => (<CarItem key={car.id} car={car} />))}
               </div>

               <div className="flex justify-center mt-10!">
               <Button onClick={() => setActiveCategory(null)} title={"View all cars"}/>
               </div>
            </div>
        </section>
    )
}

export default Cars
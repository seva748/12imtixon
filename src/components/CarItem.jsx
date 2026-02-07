import { Icon3, Icon4, Icon5, Icon6 } from "../assets/icons"

const CarItem = ({ car }) => {
    return (
        <div className="w-96.75 bg-[#F5F5F5] rounded-2xl shadow-md p-5! flex flex-col">
           <h3 className="text-[24px] font-semibold text-[#000000] mt-7.5">{car.name}</h3>
           <p className="text-[16px] text-[#555555] mt-2">{car.sizeName}</p>
           <img src={car.img} alt={car.name} className="w-full h-55 object-cover mt-4!"/>
        <div className="mt-auto grid grid-cols-2 gap-2 text-[14px] text-gray-600">
           <p className="text-[16px] flex items-center gap-3 text-[#000000] font-medium">{<Icon3/>}{car.seats}</p>
           <p className="text-[16px] flex items-center gap-3 text-[#000000] font-medium">{<Icon4/>}{car.control}</p>
           <p className="text-[16px] flex items-center gap-3 text-[#000000] font-medium">{<Icon5/>}{car.madeFrom}</p>
           <p className="text-[16px] flex items-center gap-3 text-[#000000] font-medium">{<Icon6/>}{car.fuel}</p>
        </div>
        </div>
    )
}

export default CarItem
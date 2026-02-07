import { Logo1, Logo2, Logo3, Logo4, Logo5, Logo6 } from "../assets/images"


const MoreCar = () => {
    return (
        <section className="p-40!">
            <div className="container">
                <div className="">
                <h3 className="text-[24px] text-[#000000] font-medium">More than 50 brands of cars</h3>
                 <div className="flex items-center justify-between! mt-8.5!">
                    <img src={Logo1} alt="Logo"/>
                    <img src={Logo2} alt="Logo"/>
                    <img src={Logo3} alt="Logo"/>
                    <img src={Logo4} alt="Logo"/>
                    <img src={Logo5} alt="Logo"/>
                    <img src={Logo6} alt="Logo"/>
                 </div>
                </div>
            </div>
        </section>
    )
}

export default MoreCar
import { Icon12, Icon13, Icon14 } from "../assets/icons"
import { SecImg } from "../assets/images"

const CarRental = () => {
    return (
        <section className="p-40!">
            <div className="container">
                <div className="flex items-center gap-23! rounded-2xl border p-10! border-slate-300">
                    <div>
                    <div>
                        <h3 className="text-[36px] text-[#000000] font-semibold">Car rental keeps you safe</h3>
                        <p className="text-[16px] text-[#555555] leading-6 w-147.5! mt-2.5! ">The safety of our employees and renters is our number one priority. In addition to being confident your vehicle is cleaned and sanitized every time you rent, you can also feel confident that we will take every opportunity to enhance the health and safety measures currently practiced in our operations.</p>
                    </div>
                    <div className="flex items-center mt-23.5! gap-2.5!">
                        <div className="bg-[#F5F5F5] rounded-2xl w-50! p-5!">
                            <div className="pl-34.5!"><Icon12/></div>
                            <p className="w-42.5! mt-7.25! text-[16px] leading-5.5 text-[#000000]">Every car is thoroughly sanitized and cleaned</p>
                        </div>
                         <div className="bg-[#F5F5F5] rounded-2xl w-50! p-5!">
                            <div className="pl-34.5!"><Icon13/></div>
                            <p className="w-42.5! mt-7.25! text-[16px] leading-5.5 text-[#000000]">All of our employees wear masks</p>
                        </div>
                         <div className="bg-[#F5F5F5] rounded-2xl w-50! p-5!">
                            <div className="pl-34.5!"><Icon14/></div>
                            <p className="w-42.5! mt-3.25! text-[16px] leading-5.5 text-[#000000]">We stay up to date with all protocol from the CDC</p>
                        </div>
                    </div>
                    </div>
                    <img src={SecImg} alt="img" width={386} height={452} />
                </div>

            </div>
        </section>
    )
}

export default CarRental
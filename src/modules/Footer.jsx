import { Logo } from "../assets/images"
import { InstIcon, BrawIcon, FaceIcon, WatIcon, PointingUp } from "../assets/icons"
import Button from "../components/Button"


const Footer = () => {
    return (
        <footer className="p-10!">
            <div className="container">
                <div className="flex items-center gap-16.25!">
                    <div>
                    <img src={Logo} alt="Site logo" />
                    <p className="text-[12px] text-[#555555] leading-5 mt-5! w-60!">Car rental offers a wide range of cars available for rent in Newark EWR Airport NJ. We pride ourselves in our customer service, and hassle-free renting experience.</p>
                    </div>
                    <div className="flex items-center justify-center gap-29!">
                        <div>
                        <strong className="text-[16px] text-[#000000] font-medium">Main</strong>
                        <p className="text-[14px] text-[#555555] mt-4! font-medium">My Bookings</p>
                        <p className="text-[14px] text-[#555555] mt-3! font-medium">Reservation</p>
                        </div>
                          <div>
                        <strong className="text-[16px] text-[#000000] font-medium">Categories</strong>
                        <p className="text-[14px] text-[#555555] mt-4! font-medium">Compact</p>
                        <p className="text-[14px] text-[#555555] mt-3! font-medium">Sports cars</p>
                        <p className="text-[14px] text-[#555555] mt-3! font-medium">Vans</p>
                        </div>
                          <div>
                        <strong className="text-[16px] text-[#000000] font-medium">Company</strong>
                        <p className="text-[14px] text-[#555555] mt-4! font-medium">About us</p>
                        <p className="text-[14px] text-[#555555] mt-3! font-medium">Careers</p>
                        <p className="text-[14px] text-[#555555] mt-3! font-medium">News</p>
                        <p className="text-[14px] text-[#555555] mt-3! font-medium">Contact us</p>
                        </div>
                          <div>
                        <strong className="text-[16px] text-[#000000] font-medium">Our Locations</strong>
                        <p className="text-[14px] text-[#555555] mt-4! font-medium">2118 Thornridge Cir. Syracuse</p>
                        <p className="text-[14px] text-[#555555] mt-3! font-medium">4140 Parker Rd. Allentown</p>
                        <p className="text-[14px] text-[#555555] mt-3! font-medium">4517 Washington Ave.</p>
                        </div>
                    </div>
                </div>
                <span className="w-223.75! block border border-[#E5E7EA] mt-10!"></span>
                <div className="mt-10! flex items-center">
                    <div>
                        <strong className="text-[16px] text-[#000000] leading-6">© 2022 Car rental <br /> Terms & Conditions</strong>
                    </div>
                    <div className="flex items-center ml-36.75! gap-12!">
                        <div>
                            <strong className="text-[16px] text-[#000000] font-medium">Contact</strong>
                            <p className="text-[14px] text-[#555555] mt-4! font-medium">+1 855 420 0000</p>
                            <p className="text-[14px] text-[#555555] mt-3! font-medium">carrental@gmail.com</p>
                        </div>
                        <div>
                            <strong className="text-[16px] text-[#000000] font-medium">Hours of operation</strong>
                            <p className="text-[14px] text-[#555555] mt-4! font-medium">8:00 - 21:00 Mon-Sat </p>
                            <p className="text-[14px] text-[#555555] mt-3! font-medium">9:00 - 15:00 Sundays</p>
                        </div>
                        <div>
                            <strong className="text-[16px] text-[#000000] font-medium">Social network</strong>
                            <div className="flex items-center mt-5! gap-3.75!">
                            <InstIcon/>
                            <BrawIcon/>
                            <FaceIcon/>
                            <WatIcon/>
                            </div>
                        </div>
                        <Button extraStyle={"bg-[#299764]! mt-[19px]! ml-[213px]! w-[70px]! h-[70px]!"} iconPos={"left"} icon={<PointingUp/>}/>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
import { Ava1, Google, LogoGoogle, Star } from "../assets/images"
import Button from "../components/Button"


const Instagram = () => {
    return (
        <section className="bg-[#F5F5F5]">
            <div className="container">
                <div className="p-25! flex items-center rounded-2xl!">
                    <div className="bg-[#FFFFFF] rounded-2xl p-17.5!">
                        <img src={LogoGoogle} alt="Logo" width={134} height={20}/>
                        <h2 className="text-[38px] text-[#000000] leading-12.5 font-medium w-[320px] mt-4!">Hear what the community is saying</h2>
                        <span className="span-spn block w-82.5! h-1 mt-7.5!"></span>
                        <div className="mt-7.5!">
                            <p className="text-[14px] text-[#555555] font-medium">More interesting reviews on Instagram</p>
                            <Button extraStyle={"button-btn px-[50px]! mt-[16px]! hover:text-white"} title={"Instagram"}/>
                        </div>
                    </div>
                    <div className="w-182.5! h-119.75! flex items-center justify-center rounded-2xl bg-[#299764]">
                        <div className="bg-white p-6! w-105! rounded-2xl">
                            <div className="flex items-center">
                                <img src={Ava1} alt="Img" width={42} height={42}/>
                                <div className="ml-3!">
                                <h3 className="text-[16px] text-[#000000] font-semibold">Savannah Nguyen</h3>
                                <p className="text-[14px] text-[#555555]">savannahnguyen@gmail.com</p>
                                </div>
                                <img className="ml-20.5!" src={Google} alt="img" width={42} height={42}/>
                            </div>
                            <p className="text-[14px] text-[#000000] mt-3.5!">Sagittis sed tortor, elementum vitae varius sodales consectetur. Vitae arcu ut morbi bibendum ullamcorper feugiat. Venenatis hendrerit cursus egestas sit ornare nunc vulputate aliquam sapien. Pulvinar nunc consectetur nibh consectetur mollis mauris est mauris amet. Sed hac vehicula id et dui morbi quam pulvinar condimentum. Senectus sed varius interdum nunc, arcu vulputate massa.</p>
                            <span className="border block border-slate-300 w-93! mt-6.25!"></span>
                            <div className="flex items-center gap-4! mt-6!">
                                <strong className="text-[14px] text-[#000000] font-medium">Star rating:</strong>
                                <img src={Star} alt="img" width={124} height={20} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Instagram
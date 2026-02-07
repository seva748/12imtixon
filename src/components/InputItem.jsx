import { SearchIcon } from "../assets/icons"
import Button from "./Button"

const InputItem = ({ label, placeholder, type = "text" }) => {
    return (
    <>
      {label ? <label className="">{label}</label> :
    <div className="flex items-center justify-center relative">
      <form className='absolute -bottom-8 left-75 bg-white w-150 z-10 rounded-full shadow-lg'>
            <label className='flex items-center'>
                <input className='font-medium text-[18px] leading-[100%] text-[#555555] py-5.5! pl-7.5! pr-74!' type="text" placeholder='Find the car of your dreams'/>
                 <Button className="bg-[#299764] cursor-pointer duration-300 hover:bg-[#077743]" iconPos={"right"} icon={<SearchIcon/>}/>
            </label>
        </form>
    </div>
      }
    </>
    )
}

export default InputItem



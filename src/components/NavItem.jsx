import { Icon2 } from "../assets/icons";

const NavItem = ({item}) => {
    return (
        <>
        {!item.children.length ? <a className="p-4.5! " href={item.href}>{item.title}</a> :
        <div className='p-4.5! nav-popap-wrapper relative cursor-pointer flex items-center gap-2'>
            <strong className='font-normal text-[#000000] hover:text-[#299764] duration-300'>{item.title}</strong>
            <Icon2/>
            <div className={`absolute h-0 p-2.5! duration-300 opacity-0 ${item.children.length == "3" ? "nav-popap-inner" : "nav-popap-nested"} overflow-hidden bg-slate-100 rounded-[20px] top-12.5! left-0 right-0 flex flex-col`}>
                {item.children.map(item2 => <a className='py-4.5! pl-4.5! hover:bg-[#299764] hover:rounded-[30px] duration-300' key={item2.id} href={item2.href}>{item2.title}</a>)}
            </div>
        </div>
        }
        </>
    )
}

export default NavItem
import { LogOut, MoonIcon } from "../assets/icons"
import {Logo} from "../assets/images"
import Button from "../components/Button"
import NavItem from "../components/NavItem"

const Header = () => {
    const navList = [
        {id:1, title:"Categories", href:"#", children:[]},
        {id:2, title:"About Us", href:null, children:[
            {id:3, title:"News", href:"#", children:[]},
            {id:4, title:"Careers", href:"#", children:[]},
            {id:5, title:"Locations", href:"#", children:[]}
        ]},
        {id:6, title:"Categories", href:"#", children:[
            {id:7, title:"FAQ", href:"#", children:[]},
            {id:8, title:"Contact us", href:"#", children:[]}
        ]},
    ]
    return (
        <header className="header-site relative z-50">
            <div className="container flex items-center">
                <a href="/">
                   <img src={Logo} alt="Site logo" width={150} height={40}/>
                </a>
                <nav className="flex items-center">
                    {navList.map(item => <NavItem key={item.id} item={item}/>)}
                </nav>
                <div className="flex items-center justify-center pl-78! gap-4">
                    <a className="text-[#000000] text-[18px] font-semibold" href="tel:+18554200000">+1 855 420 0000</a>
                    <Button icon={<MoonIcon/>} iconPos={"left"}/>
                    <Button icon={<LogOut/>} iconPos={"right"} title={"Login"}/>
                </div>
            </div>
        </header>
    )
}

export default Header
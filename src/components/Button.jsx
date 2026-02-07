

function Button({title, icon, iconPos, onClick, extraStyle}){
    return (
        <button onClick={onClick} className={`${title ? "group px-7.5! py-3.5! rounded-[100px] flex items-center justify-center gap-2 hover:outline  hover:outline-[#299764] hover:bg-transparent hover:text-[#299764] cursor-pointer duration-300 bg-[#299764] text-white" : "w-13.5! h-13.5! rounded-full cursor-pointer bg-slate-100 flex items-center justify-center"} ${extraStyle}`}>
            {icon && iconPos == "left" && icon}
            {title && <span>{title}</span>}
            {icon && iconPos == "right" && icon}
        </button>
    )
}

export default Button
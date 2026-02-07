

const ServiceItem = ({ title, description, icon }) => {
    return (
     <div className="container w-147.5 p-10! bg-[#F5F5F5] rounded-2xl shadow-md ">
        <div className="flex items-center">
            <div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-500 text-sm mt-2.5! w-75.5!">{description}</p>
            </div>
           <div className="mb-4! ml-38!">{icon}</div>
        </div>
    </div>
    )
}

export default ServiceItem
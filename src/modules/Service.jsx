import { Icon8, Icon9, Icon10, Icon11 } from "../assets/icons";
import ServiceItem from "../components/ServiceItem";

const Service = () => {
    const servicecards = [
    { id:1, title:"Book online,pay online", description: "Complete the booking process A-Z, with our easy online system", icon:<Icon8/>},
    { id:2, title: "Guaranteed car reservation", description: "When you book with Car rental, you can be confident your car will be waiting for you", icon: <Icon9/> },
    { id:3, title: "Unparalleled customer service", description: "We're here to help. We pride ourselves in our customer service", icon:<Icon10/>},
    { id:4, title: "No reservation or booking fees", description: "No cancellation fees if cancelled 24 hours prior to booking time", icon:<Icon11/>},
  ];
    return (
        <section>
            <div className="container">
                <div className="flex flex-col items-center text-center">
                <h3 className="text-[36px] text-[#000000] font-semibold">Unparalleled service</h3>
                <p className="text-[16px] text-[#555555] w-155! mt-2.5!">Whether you are looking for Newark Airport car rental, an insurance replacement vehicle or minivan to take on vacation Car rental has it all.</p>
                </div>
            </div>
             <div className="grid grid-cols-2 mt-10! gap-10!">
                 {servicecards.map(item => (<ServiceItem key={item.id} title={item.title} description={item.description} icon={item.icon}/> ))}
          </div>
        </section>
    )
}

export default Service
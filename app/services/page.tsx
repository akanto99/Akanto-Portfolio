"use client";
import {BsArrowDownRight} from "react-icons/bs";
import Link from "next/link";
import { title } from "process";


const services=[
    {
        num:"01",
        title:"Android App Development",
        descriptions:"Lorem ipsum dolor sit amet,  sunt in culpa qui officia deserunt mollit anim id est laborum.",
        href:"https://github.com/akanto99/Payment-gateway-with-Stripe"
    },
    {
        num:"02",
        title:"UI/UX",
        descriptions:"Lorem ipsum dolor sit amet,  sunt in culpa qui officia deserunt mollit anim id est laborum.",
        href:"https://github.com/akanto99/Payment-gateway-with-Stripe"
    },
    {
        num:"03",
        title:"Logo Design",
        descriptions:"Lorem ipsum dolor sit amet,  sunt in culpa qui officia deserunt mollit anim id est laborum.",
        href:"https://github.com/akanto99/Payment-gateway-with-Stripe"
    },
    {
        num:"04",
        title:"SEO",
        descriptions:"Lorem ipsum dolor sit amet,  sunt in culpa qui officia deserunt mollit anim id est laborum.",
        href:"https://github.com/akanto99/Payment-gateway-with-Stripe"
    },
];
import { motion } from "framer-motion";



const Services =() =>{
    return <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">

        <div className="container mx-auto"> 
            
            
            <motion.div 
            initial={{opacity:0}} 
             animate={{opacity:1, 
             transition:{delay:2.4, duration:0.4, ease:"easeIn"}
             }}
             className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
             >

                {services.map((service, index)=>{
                    return <div key={index} className="flex flex-col justyfy-center gap-6 group">
                        {/* top */}
                        <div className="w-full flex justify-between items-center">
                            <div  className="
                            text-5xl 
                            font-extrabold 
                            text-outline
                             text-transparent 
                            group-hover:text-outline-hover
                            transition-all
                            duration-500
                            "> {service.num}  </div>
                            <Link href={service.href} className="w-[50px] h-[50px] rounded-full bg-white group-hover:bg-accent transition-all duration-500
                            flex justify-center items-center hover:-rotate-45
                            "> <BsArrowDownRight className="text-primary textr-4xl"/></Link>
                        </div>
                        {/* Title */}
                        <h2 className="text-[38px] font-bold leading-none text-white group-hover:text-accent
                        transition-all duration-500
                        ">{service.title}</h2>
                        {/* Description */}
                        <p className="text-white/60">{service.descriptions}</p>
                        {/* border */}
                        <div className="border-b border-white/20 w-full"></div>
                    </div>
                })}
            </motion.div>
            
            </div>
    </section>
}
export default Services
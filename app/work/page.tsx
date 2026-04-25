"use client";
import { motion } from "framer-motion";
import React, {useState} from "react";
import {Swiper,SwiperSlide} from 'swiper/react'
import "swiper/css";
import {BsArrowUpRight, BsGithub} from 'react-icons/bs'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Link from "next/link";
import Image from "next/image";
import { Swiper as SwiperClass } from "swiper";
import WorkSliderBtns from "@/components/WorkSliderBtns";



const projects=[
      {
        num:"01",
        category:"Dinmajur",
        title:"Project 1",
        description:"Dinmajur is an instant on-demand service platform connecting customers with local service professionals at their doorstep. Built with a 3-panel structure — Dinmajur Customer, Dinmajur Task (Freelancer), and Dinmajur Partner (Retailer). Customers can book instant services like home cleaning, beauty & salon, and more. Freelancers find nearby tasks, scan QR codes to connect with shops, and withdraw earnings instantly. Partners grow their business digitally by receiving real-time orders and increasing sales through referrals.",
stack: [ { name: "Flutter" },  { name: "Dart" },{ name: "REST API" },{ name: "Socket.io" },{ name: "OneSignal" },{ name: "Realtime Maps" },{ name: "Payment Gateway" },{ name: "Firebase" }
],
        image:'/dinmajur.png',
        live:'',
        github:'',
    },
   
    {
        num:"02",
        category:"Attendly C9 App",
        title:"Project 2",
        description:"Attendly by C9 revolutionizes transport and logistics workforce management with its comprehensive suite of tools. Seamlessly assign tasks, calculate working hours, and process salaries based on regular days, weekends, and holidays. Staff members benefit from timer calculation features, ensuring accurate time tracking, including break times, for precise payroll processing. Real-time location tracking and route monitoring empower businesses to optimize resource utilization and make proactive decisions. With its three-panel structure and robust reporting functionalities :Admin, Client & Staff",
        stack:[  {name:"Flutter"},{name:"Dart"},{name:"Json Api"}  ],
        image:'/attendly1.png',
        live:'',
        github:'',
    },
    {
        num:"03",
        category:"Chaya App",
        title:"Project 3",
        description:"The project entitled “An Online Education Guideline System for Enhanced Learning Experiences.The Chaya application, built with Flutter, revolutionizes education in Bangladesh by providing students and parents with structured guidance. It ensures equitable access to curated resources, expert tutorials, and interactive learning tools across all academic levels. With hybrid support for Android and iOS, Chaya seamlessly integrates text, videos, and instant answers to enhance the learning experience. It bridges gaps between students, parents, and academia, empowering informed academic decisions. This thesis explores its development, impact on education, and role in fostering student success.",
        stack:[  {name:"Flutter"},{name:"Dart"},{name:"Firebase"}  ],
        image:'/chaya1.png',
        live:'',
        github:'',
    },
    {
        num:"04",
        category:"Smart Doctor",
        title:"Project 4",
        description:"Smart Doctor – Your instant medical solution in Bangladesh! 🏥💉 Get quick access to disease information, symptoms, and treatments. Find top hospitals & specialists for expert care. Locate the nearest ambulance in emergencies. Need blood urgently? Get instant donor connections to save lives. Your trusted healthcare guide—fast, reliable, and always available! 🚑🔍",
        stack:[  {name:"Flutter"},{name:"Dart"},{name:"Firebase"}  ],
        image:'/smdoc.png',
        live:'',
        github:'',
    }
]

const Work =() =>{
    const [project, setProject] =useState(projects[0]);

    const handleSlideChange = (swiper: SwiperClass) =>{
// get current slide index
const currentIndex=swiper.activeIndex;

// update project state based on current slide index
setProject(projects[currentIndex]);

}
    return ( <motion.section
         initial={{opacity:0}} 
    animate={{opacity:1 , transition:{
        delay:2.4, duration:0.4, ease:"easeIn"
    }}}
     className=" min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
     >

        <div className="container mx-auto">
            <div className="flex flex-col xl:flex-row xl:gap-[30px]">
            <div className="w-full xl:w-[50%] xl:h-[460px]  flex flex-col xl:justify-between order-2 xl:order-none">
                <div className="flex flex-col gap-[30px] ">
                    {/* outline Number */}
                    <div  className="text-6xl leading-none font-extrabold text-transparent text-outline">{project.num}</div>
              
              {/* Project Category */}
              <h2 className="text-[35px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500 capitalize">{project.category}</h2>
              
<div className="flex flex-col gap-4 w-full">

  {/* Description */}
  <p className="text-white/60 leading-relaxed">
    {project.description}
  </p>

  {/* Stack (always new line) */}
  <ul className="flex flex-wrap gap-2 mt-2">
    {project.stack.map((item, index) => (
      <li 
        key={index} 
        className="text-sm text-accent bg-accent/10 px-3 py-1 rounded-md"
      >
        {item.name}
      </li>
    ))}
  </ul>

</div>
              {/* border */}
              <div className="border border-white/20"></div>




               {/* buttons */}
              <div className="flex items-center gap-4">
                {/* live project button */}
                <Link href={project.live}>
              <TooltipProvider delayDuration={100}>
                <Tooltip>
                    <TooltipTrigger className="w-[55px] h-[55px] rounded-full bg-white/5 flex justify-center items-center group">
                        <BsArrowUpRight className="text-white text-3xl group-hover:text-accent"/>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Live Project</p>
                    </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              </Link>


              {/* Github project button */}
              <Link href={project.github}>
              <TooltipProvider delayDuration={100}>
                <Tooltip>
                    <TooltipTrigger className="w-[55px] h-[55px] rounded-full bg-white/5 flex justify-center items-center group">
                        <BsGithub className="text-white text-3xl group-hover:text-accent"/>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p>Github Repository</p>
                    </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              </Link>

              </div>


                </div>
            </div>
            <div  className="w-full xl:w-[50%]">
                        <Swiper
                        spaceBetween={30}
                        slidesPerView={1}
                        className="xl:h-[520px] mb-12"
                        onSlideChange={handleSlideChange}
                        >
                        {projects.map((project, index) => (
                            <SwiperSlide key={index} className="w-full">
                                
                                <div className=" h-[460px] relative group flex justify-center items-center bg-pink-50/20">
                                    {/* overlays */}
                                    <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>

                                    {/* image */}
                                    <div className="relative w-full h-full">
                                        <Image src={project.image} fill className="object-cover" alt=""></Image>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                         {/* Slider button */}
                         <WorkSliderBtns 
                         containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-22px)] xl:bottom-0 z-20 w-full justify-between
                         xl:w-max xl:justify-none  "
                         btnStyle="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
                         />
                        </Swiper>

            </div>
            </div>
        </div>
    </motion.section>
    );
}
export default Work
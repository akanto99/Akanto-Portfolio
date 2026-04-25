"use client";
import { SiC, SiCplusplus, SiDart, SiFirebase, SiFlutter, SiMysql, SiPostman, SiAdobexd, SiJson, } from "react-icons/si";
import { FaAndroid, FaApple, FaCss3, FaFigma, FaGit, FaHtml5, FaJava, FaJs, FaLaravel, FaNodeJs, FaPhp, FaReact, FaWordpress } from "react-icons/fa";

import {SiTailwindcss, SiNextdotjs} from "react-icons/si";

// About Data
const about={
    title:"About Me",
    description: "Passionate Flutter Mobile Application Developer & UI/UX Designer with expertise in building high-performance mobile applications. Proficient in Dart, Firebase, Laravel, MySQL, Node.js, REST API, and Socket.io for real-time communication. Experienced in integrating Google Maps API for real-time maps, SSL Payment Gateways, Push Notifications (OneSignal & Firebase), and WebSocket for live data streaming. With a strong foundation in front-end development and API parsing, I enjoy creating seamless user experiences, optimizing performance, and working collaboratively to deliver innovative solutions.",    info:[
        {
            fieldName:"Name",
            fieldValue:"Md Nahid Hassan Akanto"
        },
        {
            fieldName:"Phone",
            fieldValue:"(+8801928387003)"
        },
        {
            fieldName:"Experience",
            fieldValue:"5+ Years"
        },
        {
            fieldName:"Skype",
            fieldValue:"akanto.skype"
        },
        {
            fieldName:"Nationality",
            fieldValue:"Bangladesh"
        },
        {
            fieldName:"Email",
            fieldValue:"akanto.pen@gmail.com"
        },
        {
            fieldName:"Freelance",
            fieldValue:"Available"
        },
        {
            fieldName:"Language",
            fieldValue:"English, Hindi, Bangla"
        },
    ]
};



// Experience Data
const experience = {
    icon: '/assets/resume/badge.svg',
    title: "My Experience",
    description: "Passionate Flutter developer with hands-on experience in mobile app development, UI/UX design, backend services, and training. Proven track record in building high-quality applications and mentoring aspiring developers.",
    items: [
         {
            company: "Labfry Technology",
            position: "Senior Mobile App Developer",
            duration: "May 2025 - Present",
        },
        {
            company: "Prospect Engine LLC",
            position: "Flutter App & iOS Developer",
            duration: "Nov 2023 - April 2025",
        },
        {
            company: "ZoroSys IT",
            position: "Advanced Flutter Trainer (ZSP02)",
            duration: "Year : 2023",
        },
        {
            company: "DevXGeo IT",
            position: "Basic Flutter Trainer (DG)",
            duration: "Year : 2021",
        },
        {
            company: "Simple Academy",
            position: "X-Founder",
            duration: "Year : 2021",
        },
        {
            company: "Freelance Projects",
            position: "Flutter App Developer",
            duration: "Year : 2020",
        },
        {
            company: "Trusted Islami Society",
            position: "Founder & Audit Team Lead",
            duration: "2020 - Present",
        }
    ]
};


// Education Data
const education = {
    icon: '/assets/resume/cap.svg',
    title: "My Education",
    description: "Dedicated to continuous learning and skill development in computer science, mobile app development, and UI/UX design.",
    items: [
        {
            institution: "Ahsanullah",
            degree: "B.Sc. in CSE",
            duration: "2017 - 2021",
        },
        {
            institution: "Shaheed Ramiz Uddin Cantonment College",
            degree: "Higher Secondary Certificate (HSC)",
            duration: "2015 - 2016",
        },
        {
            institution: "M.A Mazid School & College",
            degree: "Secondary School Certificate (SSC)",
            duration: "2013 - 2014",
        },
        {
            institution: "ICT Division - Dot Com 23 Project",
            degree: "Flutter Development Certification",
            duration: "2024",
        },
        {
            institution: "Udemy",
            degree: "Flutter & Mobile App Development Course",
            duration: "2024",
        }
    ]
};

// Skills Data
const skills={
    title:"My skills",
    description:"Proficient in Flutter, Dart, Android, and iOS for mobile app development, with expertise in C, C++, Java, Laravel, and MySQL . Skilled in Firebase, Git, Postman, JSON, and WordPress, along with Figma, Adobe XD for UI/UX design, and Basic- HTML5, CSS3, JavaScript for web technologies.",
    skillList:[
        { icon: <SiFlutter />, name: "Flutter" },
        { icon: <SiDart />, name: "Dart" },
        { icon: <FaAndroid />, name: "Android" },
        { icon: <FaApple />, name: "iOS" },
        { icon: <SiC />, name: "C" },
        { icon: <SiCplusplus />, name: "C++" },
        { icon: <FaJava />, name: "Java" },
        { icon: <FaLaravel />, name: "Laravel" },
        { icon: <SiMysql />, name: "MySQL" },
        { icon: <SiFirebase />, name: "Firebase" },
        { icon: <FaGit />, name: "Git" },
        { icon: <SiPostman />, name: "Postman" },
        { icon: <FaFigma />, name: "Figma" },
        { icon: <SiAdobexd />, name: "Adobe XD" },
        { icon: <SiJson />, name: "JSON" },
        { icon: <FaWordpress />, name: "WordPress" },
        { icon: <FaHtml5 />, name: "HTML 5" },
        { icon: <FaCss3 />, name: "CSS 3" },
        { icon: <FaJs />, name: "JavaScript" }
    ]
};



import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import {ScrollArea} from "@/components/ui/scroll-area"
import { motion } from "framer-motion";





const Resume =() =>{
    return <motion.div 
    initial={{opacity:0}} 
    animate={{opacity:1, 
        transition:{delay:2.4,
            duration:0.4,
             ease:"easeIn"}
            }}
            className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
            >
                <div className="container mx auto">
                <Tabs 
                defaultValue="experience"
    className="flex flex-col xl:flex-row gap-[60px]"
                >
    <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6" >
        <TabsTrigger value="experience">Experience</TabsTrigger>
        <TabsTrigger value="education">Education</TabsTrigger>
        <TabsTrigger value="skills">Skills</TabsTrigger>
        <TabsTrigger value="about">About me</TabsTrigger>
    </TabsList>

{/* CONTENT */}
<div className="min-h-[70vh] w-full">
{/* experience */}
<TabsContent value="experience" className="w-full">
    <div className="flex flex-col gap-[30px] text-center xl:text-left">
        <h3 className="text-3xl font-bold">{experience.title}</h3>
        <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{experience.description}</p>
        <ScrollArea className="h-[600px]">
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                {experience.items.map((item, index)=>{
                    return <li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col 
                    justify-center items-center lg:items-start gap-1">
                        <span className="text-accent">{item.duration} </span>
                        <h3 className="text-lg max-w-[260px] min-h-[60px] text-center lg:text-left">{item.position}</h3>
                        <div className="flex items-center gap-3">
                            {/* dot */}
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                <p className="text-white/60">{item.company}</p>



                        </div>
                    </li>
                })}
            </ul>
        </ScrollArea>
    </div>
</TabsContent>





{/* education */}
<TabsContent value="education" className="w-full">
    
<div className="flex flex-col gap-[30px] text-center xl:text-left">
<h3 className="text-3xl font-bold">{education.title}</h3>
        <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{education.description}</p>
        <ScrollArea className="h-[400px]">
            <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                {education.items.map((item, index)=>{
                    return <li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col 
                    justify-center items-center lg:items-start gap-1">
                        <span className="text-accent">{item.duration}</span>
                        <h3 className="text-lg max-w-[260px] min-h-[60px] text-center lg:text-left">{item.degree}</h3>
                        <div className="flex items-center gap-3">
                            {/* dot */}
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                                <p className="text-white/60">{item.institution}</p>
                        </div>
                    </li>
                })}
            </ul>
        </ScrollArea>
    </div>
</TabsContent>





{/* skills */}
<TabsContent value="skills" className="w-full h-full">

    <div className="flex flex-col gap-[30px]">
       <div className="flex flex-col gap-[30px] text-center xl:text-left">
       <h3 className="text-3xl font-bold">{skills.title}</h3>
       <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{skills.description}</p>

       <ul  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
        {skills.skillList.map((skill,index)=>{
            return <li key={index}>
                <TooltipProvider delayDuration={100}>
                    <Tooltip>
                    <TooltipTrigger className="w-full h-[150px] bg-[#232329] rounded-xl flex justify-center items-center group">
                        <div className="text-6xl group-hover:text-accent transition-all duration-300">
                            {
                                skill.icon
                            }
                        </div>
                    </TooltipTrigger>
                    <TooltipContent>
                        <p className="capitalize">
                        {skill.name}
                        </p>
                    </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </li>
        })}
    </ul>
       </div>
    </div>
</TabsContent>





{/* about */}
<TabsContent value="about" className="w-full text-center xl:text-left">
    <div className="flex flex-col gap-[30px]">
        <h3 className="text-3xl font-bold">{about.title}</h3>
        <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{about.description}</p>
        <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[620px] mx-auto xl:mx-0">
            {
                about.info.map((item, index)=>{
                    return <li key={index} className="flex items-center justify-center xl:justify-start gap-4">
                        <span className="text-white/60">{item.fieldName}</span>
                        <span className="text-lg">{item.fieldValue}</span>
                    </li>
                })
            }
        </ul>
    </div>

</TabsContent>


</div>


</Tabs>

                </div>

            </motion.div>
}
export default Resume
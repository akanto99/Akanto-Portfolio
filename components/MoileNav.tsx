"use client";
import {Sheet, SheetContent, SheetTrigger} from '@/components/ui/sheet';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { CiMenuFries } from 'react-icons/ci';
import Image from 'next/image'; 




const links=[
    {
        name:"home",
        path:"/"
    },
    {
        name:"services",
        path:"/services"
    },
    {
        name:"resume",
        path:"/resume"
    },
    {
        name:"work",
        path:"/work"
    },
    {
        name:"contact",
        path:"/contact"
    },
    ];


const MoileNav =()=>{

// return <nav>desktop nav</nav>
const pathname=usePathname();
console.log(pathname);
return (
    <Sheet>

<SheetTrigger className="flex justify-center items-center">
    <CiMenuFries className="text-[32px] text-accent" />
</SheetTrigger>

<SheetContent className="flex flex-col">


{/* logo */}
<div className="mt-20 mb-12 text-center text-2xl">

<Link href ="/">
<h1 className="text-4xl font-semibold"></h1>
<Image 
                            src="/ak.png"  
                            alt="Logo"
                            width={120}      
                            height={40}    
                            priority         
                        /></Link>
</div>


{/* nav */}
<nav className="flex flex-col justify-center items-center gap-8">
{links.map((link, index)=>{
            return <Link href={link.path} 
            key={index} 
            className={`${link.path==pathname && "text-accent border-b-2 border-accent"}
            text-xl capitalize 
            hover:text-accent transition-all`}
            >
                {link.name}
            </Link>
        })}
</nav>
</SheetContent>


    </Sheet>
);
}
export default  MoileNav
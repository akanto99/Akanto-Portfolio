// import Link from "next/link";

// import { Button } from "./ui/button";

// import React from "react";
// import Nav from "./Nav";
// import MoileNav from "./MoileNav";


// const Header=()=>{
//     return <header className="py-8 xl:py-12 text-white">
        
//     <div className="container mx-auto flex justify-between items-center">
//         {/* logo */}
// <Link href="/">
// <h1 className="text-4xl font-semibold">
// Luke<span className="text-accent">.</span>
// </h1>
// </Link>

// {/* Deskto nav & hire me button*/}
// <div className="hidden xl:flex items-center gap-8">
// <Nav />
// <Link href ="/contact">
// <Button>Hire Me</Button>
// </Link>
// </div>



// {/* mobile nav */}
// <div className ="xl:hidden">
//     <MoileNav/>
// </div>



//     </div>
//     </header>

// };
// export default Header;

import Link from "next/link";
import Image from "next/image";  // Import Next.js Image component
import { Button } from "./ui/button";
import React from "react";
import Nav from "./Nav";
import MoileNav from "./MoileNav";

const Header = () => {
    return (
        <header className="py-8 xl:py-12 text-white">
            <div className="container mx-auto flex justify-between items-center">
                {/* Logo */}
                <Link href="/">
                    <Image 
                        src="/ak.png"   // Path to your PNG logo in the public folder
                        alt="Logo"
                        width={100}       // Adjust width as needed
                        height={40}       // Adjust height as needed
                        priority          // Ensures fast loading
                    />
                </Link>

                {/* Desktop nav & Hire Me button */}
                <div className="hidden xl:flex items-center gap-8">
                    <Nav />
                    <Link href="/contact">
                        <Button>Hire Me</Button>
                    </Link>
                </div>

                {/* Mobile nav */}
                <div className="xl:hidden">
                    <MoileNav />
                </div>
            </div>
        </header>
    );
};

export default Header;

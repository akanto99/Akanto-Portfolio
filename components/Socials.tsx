// import Link from "next/link";
// import {FaGithub, FaLinkedinIn, FaFacebook, FaTwitter, FaInstagram} from "react-icons/fa"

// // const socials=[
// //     {icon:<FaGithub/>,path:""},
// //     {icon:<FaLinkedinIn/>,path:""},
// //     {icon:<FaFacebook/>,path:""},
// //     {icon:<FaTwitter/>,path:""},
// // ]
// const socials = [
//     { icon: <FaGithub />, path: "https://github.com/akanto99" },
//     { icon: <FaLinkedinIn />, path: "https://linkedin.com/in/md.nahid.hassan.akanto" },
//     { icon: <FaFacebook />, path: "https://facebook.com/md.nahid.hassan.akanto" },
//     { icon: <FaInstagram />, path: "https://instagram.com/md.nahid.hassan.akanto" },
// ];


// // const Socials= ({containerStyles, iconStyles})=>{
// //     return <div className={containerStyles}>
// //         {socials.map((item,index)=>{
// //             return <Link key={index} href={item.path} className={iconStyles}>
// //                 {item.icon}
// //                 </Link>
// //         })}
// //     </div>
// // }

// const Socials = ({ containerStyles, iconStyles }) => {
//     return (
//         <div className={containerStyles}>
//             {socials.map((item, index) => (
//                 <a 
//                     key={index} 
//                     href={item.path} 
//                     target="_blank" 
//                     rel="noopener noreferrer" 
//                     className={iconStyles}
//                 >
//                     {item.icon}
//                 </a>
//             ))}
//         </div>
//     );
// };

// export default Socials;

import Link from "next/link";
import { FaGithub, FaLinkedinIn, FaFacebook, FaInstagram } from "react-icons/fa";

const socials = [
    { icon: <FaGithub />, path: "https://github.com/akanto99" },
    { icon: <FaLinkedinIn />, path: "https://linkedin.com/in/md.nahid.hassan.akanto" },
    { icon: <FaFacebook />, path: "https://facebook.com/md.nahid.hassan.akanto" },
    { icon: <FaInstagram />, path: "https://instagram.com/md.nahid.hassan.akanto" },
];

// Define the props interface
interface SocialsProps {
    containerStyles?: string;
    iconStyles?: string;
}

const Socials: React.FC<SocialsProps> = ({ containerStyles, iconStyles }) => {
    return (
        <div className={containerStyles}>
            {socials.map((item, index) => (
                <a 
                    key={index} 
                    href={item.path} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={iconStyles}
                >
                    {item.icon}
                </a>
            ))}
        </div>
    );
};

export default Socials;

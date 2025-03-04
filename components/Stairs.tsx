// import React from "react";
// import {animate, motion} from "framer-motion";
// const stairAnimation= {
//     initial:{
//         top:"0%",
//     },
//     animate:{
//         top:"100%"
//     },
//     exit:{
//         top:["100%","0%"]
//     }
// }



// //calculate the reverse index for staggred dalay
// const reverseIndex =(index)=>{
// const totalSteps=6; //number of steps
// return totalSteps-index -1;
// }

// const Stairs =() =>{
// return (
//      <>

// {
// /* render 6 motion divs, each reprenting a step of the stairs
// Each div will have the same animation defined bythe stairsAnimation object.
// The delay for each div is calculated sinomically based on its seversed index,
// creating a staggered effect with decreasing delay for each subsequest step
// */
// }
// {[...Array(6)].map((_,index)=>{
//     return (
//         <motion.div key={index} variants={stairAnimation} initial="initial"
// animate="animate" exit="exit" transition={{
//     duration:0.4,
//     ease:'easeInOut',
//     delay:reverseIndex(index) *0.1,
// }}
// className="h-full w-full bg-white relative"
// />
//     );


// })}
// </>
// );
// }
// export default Stairs;
import React from "react";
import { motion } from "framer-motion";

const stairAnimation = {
    initial: {
        top: "0%",
    },
    animate: {
        top: "100%",
    },
    exit: {
        top: ["100%", "0%"],
    },
};

// Calculate the reverse index for staggered delay
const reverseIndex = (index: number) => {
    const totalSteps = 6; // number of steps
    return totalSteps - index - 1;
};

const Stairs = () => {
    return (
        <>
            {/* Render 6 motion divs, each representing a step of the stairs */}
            {/* Each div will have the same animation defined by the stairAnimation object. */}
            {/* The delay for each div is calculated synthetically based on its reverse index, creating a staggered effect */}
            {[...Array(6)].map((_, index) => {
                return (
                    <motion.div
                        key={index}
                        variants={stairAnimation}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{
                            duration: 0.4,
                            ease: "easeInOut",
                            delay: reverseIndex(index) * 0.1,
                        }}
                        className="h-full w-full bg-white relative"
                    />
                );
            })}
        </>
    );
};

export default Stairs;

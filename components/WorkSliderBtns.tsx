"use client";
import { useSwiper } from "swiper/react";
import { PiCaretLeftBold, PiCaretRightBold } from "react-icons/pi";

// Define types for props
interface WorkSliderBtnsProps {
  containerStyles?: string;
  btnStyle?: string;
  iconsStyles?: string;
}

const WorkSliderBtns: React.FC<WorkSliderBtnsProps> = ({
  containerStyles = "",
  btnStyle = "",
  iconsStyles = "",
}) => {
  const swiper = useSwiper();

  if (!swiper) return null; // Prevent errors on first render

  return (
    <div className={containerStyles}>
      <button className={btnStyle} onClick={() => swiper.slidePrev()}>
        <PiCaretLeftBold className={iconsStyles} />
      </button>

      <button className={btnStyle} onClick={() => swiper.slideNext()}>
        <PiCaretRightBold className={iconsStyles} />
      </button>
    </div>
  );
};

export default WorkSliderBtns;

import Layout from "./Layout";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import ArrowRight from "../../assets/ArrowRight.svg";

// Todo
// remove arrow from carosel

function DiscoverNewJobs() {
  const settings = {
    // dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
  };
  return (
    <Layout
      // Dynamically apply the background class based on current slide
      //
      className="hidden h-auto w-full items-center justify-center gap-[3rem] border-[0.5px] border-primary-40 bg-primary-40 pb-[1.5rem] pt-[0.1rem] lg:mb-[9rem] lg:block lg:gap-[0rem] lg:px-[0]"
    >
      <div className="flex h-auto w-full flex-row justify-center py-[1rem]">
        <h1 className="text-center text-Semi-bold-Headline-Small font-semibold leading-[2rem] text-neutral-100">
          Discover New Jobs
        </h1>
      </div>
      <Slider className="flex w-full flex-row" {...settings}>
        <Jobcard />
        <Jobcard />
        <Jobcard />
        {/* <div className="flex h-auto w-full flex-col items-center justify-start px-[1.4rem] py-[1rem]">
          
        </div>
        <div className="flex h-auto w-full flex-col items-center justify-start px-[1.4rem] py-[1rem]"></div>
        <div className="flex h-auto w-full flex-col items-center justify-start px-[1.4rem] py-[1rem]"></div> */}
      </Slider>
      <div className="flex h-auto w-full flex-row justify-center py-[0.5rem]">
        <p className="flex cursor-pointer items-center justify-center gap-[0.5rem] text-center text-Semi-bold-Headline-Small font-semibold leading-[2rem] text-neutral-100">
          View More Jobs
          <span>
            <img src={ArrowRight} alt="arrow forward" />
          </span>
        </p>
      </div>
    </Layout>
  );
}

const Jobcard = () => (
  <div className="item-center my-[0.5rem] flex h-auto w-[90%] cursor-pointer flex-row justify-between gap-[1rem] rounded-[1rem] border-[0.5px] bg-white px-[1.8rem] py-[3rem]">
    <div className="flex h-auto w-[80%] flex-col items-start justify-start gap-[0.5rem]">
      <h2 className="text-nowrap text-Semi-bold-Title-Medium text-primary-10">
        Senior Structural Engineer
      </h2>
      <p className="text-nowrap text-Regular-Body-Medium text-neutral-40">
        Zenith Constructions Ltd
      </p>
      <p className="text-nowrap text-Regular-Body-Medium text-neutral-40">
        Lagos, Nigeria | Full-time
      </p>
    </div>

    <div className="items-right flex h-auto w-[40%] flex-col justify-center">
      <p className="cursor-pointer text-nowrap text-right text-Semi-bold-Title-Medium text-primary-40">
        Apply Now
      </p>
    </div>
  </div>
);

export default DiscoverNewJobs;

// with center padding
//   <Layout
// // Dynamically apply the background class based on current slide
// className="hidden h-auto w-full items-center justify-center  lg:mb-[9rem] lg:block"
// >
// <div className="h-auto w-full gap-[1.5rem] rounded-[1.5rem] border-[0.5px] border-primary-40 bg-primary-40 px-[1.5rem] pb-[1rem] pt-[0.1rem]">
//   <div className="flex h-auto w-full flex-row justify-center py-[0.5rem]">
//     <h1 className="text-center text-Semi-bold-Headline-Small font-semibold leading-[2rem] text-neutral-100">
//       Discover New Jobs
//     </h1>
//   </div>

//   <Slider className="flex w-full flex-row" {...settings}>
//     <Jobcard />
//     <Jobcard />
//     <Jobcard />
//     {/* <div className="flex h-auto w-full flex-col items-center justify-start px-[1.4rem] py-[1rem]">

//   </div>
//   <div className="flex h-auto w-full flex-col items-center justify-start px-[1.4rem] py-[1rem]"></div>
//   <div className="flex h-auto w-full flex-col items-center justify-start px-[1.4rem] py-[1rem]"></div> */
// }
//    </Slider>

//    <div className="flex h-auto w-full flex-row justify-center py-[1.5rem]">
//      <p className="flex cursor-pointer items-center justify-center gap-[0.5rem] text-center text-Semi-bold-Headline-Small font-semibold leading-[2rem] text-neutral-100">
//        View More Jobs
//        <span>
//          <img src={ArrowRight} alt="arrow forward" />
//        </span>
//      </p>
//    </div>
//  </div>
//  </Layout>

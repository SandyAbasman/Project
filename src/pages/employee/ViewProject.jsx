import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Check, ChevronLeft, ChevronRight, Pencil, Trash2 } from "lucide-react";
import Button from "../../components/Button";

const ViewProject = () => {
  return (
    <div className="flex h-auto w-full flex-shrink-0 flex-col items-start bg-white pb-[1rem]">
      <ImageSlider />
      <ProjectInfo />
      <ProjectInfo />
      <ActionButtons />
    </div>
  );
};

export default ViewProject;

const ImageSlider = () => {
  const NextArrow = ({ className, style, onClick }) => {
    return (
      <div
        className={`${className} absolute right-4 top-1/2 z-10 -translate-y-1/2 transform cursor-pointer rounded-full bg-black p-2 text-white`}
        style={{ ...style }}
        onClick={onClick}
      >
        <ChevronRight className="absolute right-10 h-[2rem] w-[2rem] rounded-[6.25rem] bg-white text-[#343330]" />
      </div>
    );
  };

  const PrevArrow = ({ className, style, onClick }) => {
    return (
      <div
        className={`${className} absolute left-4 top-1/2 z-10 -translate-y-1/2 transform cursor-pointer rounded-full bg-black p-2 text-white`}
        style={{ ...style }}
        onClick={onClick}
      >
        <ChevronLeft className="absolute left-10 h-[2rem] w-[2rem] rounded-[6.25rem] bg-white text-[#343330]" />
      </div>
    );
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <div className="relative w-full">
      <Slider {...settings}>
        <div className="flex h-[23.5rem] flex-col items-center gap-[0.5rem]">
          <img
            src="/images/image1.svg"
            className="h-full w-full object-cover"
          />
          <h1 className="w-full pt-[0.5rem] text-center text-Medium-Body-Medium text-neutral-40">
            Front view of Builder’s Property
          </h1>
        </div>
        <div className="flex h-[23.5rem] flex-col items-center gap-[0.5rem]">
          <img
            src="/images/image2.svg"
            className="h-full w-full object-cover"
          />
          <h1 className="w-full pt-[0.5rem] text-center text-Medium-Body-Medium text-neutral-40">
            Backview view of Builder’s Property
          </h1>
        </div>
        <div className="flex h-[23.5rem] flex-col items-center gap-[0.5rem]">
          <img
            src="/images/image3.svg"
            className="h-full w-full object-cover"
          />
          <h1 className="w-full pt-[0.5rem] text-center text-Medium-Body-Medium text-neutral-40">
            Inside view of Builder’s Property
          </h1>
        </div>
      </Slider>

      <div className="flex h-auto w-full flex-col items-start gap-[3.1875rem] p-[1.5rem]">
        <div className="flex h-auto w-full items-center justify-between self-stretch">
          <div className="flex flex-col gap-[0.5rem]">
            <h2 className="text-Semi-bold-Headline-Small text-neutral-20">
              Construction of Builder’s Property
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              Ongoing since May 2024
            </p>
          </div>

          <p className="rounded-[6.25rem] bg-[#E5F7E9] px-[1.5rem] py-[0.75rem] text-Medium-Body-Large text-success-20">
            Ongoing
          </p>
        </div>

        {/* project overview */}
        <div className="flex flex-col items-start gap-[0.5rem] self-stretch">
          <h2 className="text-Semi-bold-Title-Large text-primary-40">
            Project Overview
          </h2>
          <p className="text-Regular-Body-Large text-neutral-40">
            The Builder’s project focuses on developing a 20-floor residential
            complex in the heart of the city. The project combines modern
            architecture with sustainable construction practices, aiming to
            provide residents with a premium living experience. My role as a
            civil engineer includes coordinating with architects and
            contractors, managing resources, and ensuring compliance with safety
            standards and project deadlines.
          </p>
        </div>
      </div>
    </div>
  );
};

const ProjectInfo = () => {
  return (
    <div className="w-full flex-col items-start gap-[1.5rem] self-stretch">
      <img src="/images/image2.svg" />
      <div className="flex flex-col items-start gap-[1.5rem] self-stretch p-[1.5rem]">
        <h2 className="text-Semi-bold-Title-Large text-primary-40">
          Key Features
        </h2>

        <div className="flex w-full flex-col gap-[1rem]">
          <div className="flex flex-col gap-[0.5rem]">
            <h2 className="text-Medium-Body-Large text-neutral-20">
              Green Building Design:
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {`Incorporates energy-efficient materials and solar panels to
              promote sustainability.`}
            </p>
          </div>
          <div className="flex flex-col gap-[0.5rem]">
            <h2 className="text-Medium-Body-Large text-neutral-20">
              Modern Amenities:
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {`Includes a rooftop garden, fitness center, swimming pool, and smart home integration.`}
            </p>
          </div>
          <div className="flex flex-col gap-[0.5rem]">
            <h2 className="text-Medium-Body-Large text-neutral-20">
              Community-Centered:
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {`Incorporates energy-efficient materials and solar panels to
              promote sustainability. `}
            </p>
          </div>
          <div className="flex flex-col gap-[0.5rem]">
            <h2 className="text-Medium-Body-Large text-neutral-20">
              Premium Safety Standards:
            </h2>
            <p className="text-Regular-Body-Large text-neutral-40">
              {`Incorporates energy-efficient materials and solar panels to
              promote sustainability.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActionButtons = () => {
  return (
    <div className="self-s flex items-center gap-[1rem] px-[1.5rem]">
      <Button className="flex gap-[0.62rem] border border-secondary-40 bg-white text-Medium-Body-Large text-secondary-40">
        <Pencil className="h-[1.25rem] w-[1.25rem]" />
        Edit Project
      </Button>
      <Button className="flex gap-[0.62rem] border border-error-50 bg-white text-Medium-Body-Large text-error-50">
        <Trash2 className="h-[1.25rem] w-[1.25rem]" />
        Delete Project
      </Button>
      <Button className="flex gap-[0.62rem] border border-success-50 bg-white text-Medium-Body-Large text-success-50">
        <Check className="h-[1.25rem] w-[1.25rem]" />
        Mark as Completed
      </Button>
    </div>
  );
};

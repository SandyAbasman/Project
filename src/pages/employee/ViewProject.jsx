// import { useParams } from "react-router";
// import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const ViewProject = ({ setIsView }) => {
  return (
    <div className="flex h-auto w-full flex-shrink-0 flex-col gap-3 self-stretch rounded-[0.5rem] bg-[#fafafa] p-[1.5rem] md:gap-4">
      <div className="flex flex-col gap-[0.5px] self-stretch">
        <h2 className="font-inter text-[1.5rem] font-semibold leading-[normal] text-black">
          Project History
        </h2>
        <p className="font-inter text-base font-normal leading-[normal] text-[#817B7B]">
          Log of all your project updates
        </p>
      </div>

      <div className="flex flex-col items-center gap-[2rem] self-stretch rounded-[1.5rem] bg-white px-[1rem]">
        <div className="flex flex-col items-center gap-[1.5rem] self-stretch p-[1.5rem]">
          <div
            onClick={() => setIsView(false)}
            className="mb-4 flex h-auto w-full cursor-pointer justify-end md:mb-6"
          >
            <span className="text-Medium-Body-Medium text-neutral-40 transition-colors hover:text-error-40">
              Close
            </span>
          </div>
          <div className="flex items-center justify-between self-stretch">
            <h2 className="min-w-0 flex-1 pr-2 text-wrap text-Regular-Headline-Small text-black">
              Modern Residential House
            </h2>
            <div
              className={`flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1 md:p-[0.625rem]`}
            >
              <p className="text-xs text-success-40 md:text-Medium-Body-Small">
                ongoing
              </p>
            </div>
          </div>
          <div className="flex w-full flex-col gap-[0.5rem] font-inter text-Regular-Body-Medium text-neutral-40">
            <p className="flex items-center gap-[0.2rem]">
              <Briefcase className="size-[1rem]" /> BuildRight Construction Co.
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <MapPin className="size-[1rem]" /> Lekki, Lagos
            </p>
            <p className="flex items-center gap-[0.2rem]">
              <Calendar className="size-[1rem]" /> Mar 15, 2023
            </p>
          </div>
          <div className="w-full">
            <p className="text-Regular-Body-Medium italic text-neutral-40">
              This project was automatically created when you were selected for
              the job. Update your progress regularly to keep your employer
              informed.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem]">
          <div className="flex items-start gap-[0.5rem]">
            <div className="flex flex-col items-center justify-start gap-[0.2rem]">
              <div className="h-[1rem] w-[1rem] rounded-[6.25rem] bg-[#008000]"></div>

              <div className="h-[28.6875rem] w-[0.0625rem] bg-[#CBCED2]" />
            </div>
            <div className="flex flex-col gap-[1.125rem]">
              <div className="flex items-center justify-between self-stretch">
                <h2 className="text-Regular-Body-Medium text-[#79818B]">
                  May 15, 2024
                </h2>
                <div
                  className={`flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1 md:p-[0.625rem]`}
                >
                  <p className="text-xs text-success-40 md:text-Medium-Body-Small">
                    ongoing
                  </p>
                </div>
              </div>
              <div>
                <p className="text-Regular-Body-Large text-neutral-40">
                  Today, I arrived at the construction site and reviewed the
                  project requirements for the electrical wiring of a
                  three-bedroom house. I inspected the materials provided,
                  verified the electrical plans, and marked out the conduit
                  routes on the walls.{" "}
                </p>
              </div>
              <div className="flex items-end gap-[2.3125rem]">
                <div className="w-full">
                  <img
                    src="/images/projectImage.svg"
                    className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                    alt=""
                  />
                </div>
                <div className="flex w-full flex-col items-start justify-between gap-[1.3125rem]">
                  <img
                    src="/images/projectImage.svg"
                    className="h-[9.6875rem] w-full rounded-[1rem] object-cover"
                    alt=""
                  />
                  <img
                    src="/images/projectImage.svg"
                    className="h-[9.6875rem] w-full rounded-[1rem] object-cover"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem]">
          <div className="flex items-start gap-[0.5rem]">
            <div className="flex flex-col items-center justify-start gap-[0.2rem]">
              <div className="h-[1rem] w-[1rem] rounded-[6.25rem] bg-[#008000]"></div>

              <div className="h-[28.6875rem] w-[0.0625rem] bg-[#CBCED2]" />
            </div>
            <div className="flex flex-col gap-[1.125rem]">
              <div className="flex items-center justify-between self-stretch">
                <h2 className="text-Regular-Body-Medium text-[#79818B]">
                  May 15, 2024
                </h2>
                <div
                  className={`flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1 md:p-[0.625rem]`}
                >
                  <p className="text-xs text-success-40 md:text-Medium-Body-Small">
                    ongoing
                  </p>
                </div>
              </div>
              <div>
                <p className="text-Regular-Body-Large text-neutral-40">
                  Today, I arrived at the construction site and reviewed the
                  project requirements for the electrical wiring of a
                  three-bedroom house. I inspected the materials provided,
                  verified the electrical plans, and marked out the conduit
                  routes on the walls.{" "}
                </p>
              </div>
              <div className="flex items-end gap-[2.3125rem]">
                <div className="w-full">
                  <img
                    src="/images/projectImage.svg"
                    className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                    alt=""
                  />
                </div>
                <div className="flex w-full flex-col items-start justify-between gap-[1.3125rem]">
                  <img
                    src="/images/projectImage.svg"
                    className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-[2rem] rounded-[1rem] border p-[1rem]">
          <div className="flex items-start gap-[0.5rem]">
            <div className="flex flex-col items-center justify-start gap-[0.2rem]">
              <div className="h-[1rem] w-[1rem] rounded-[6.25rem] bg-[#008000]"></div>

              <div className="h-[28.6875rem] w-[0.0625rem] bg-[#CBCED2]" />
            </div>
            <div className="flex flex-col gap-[1.125rem]">
              <div className="flex items-center justify-between self-stretch">
                <h2 className="text-Regular-Body-Medium text-[#79818B]">
                  May 15, 2024
                </h2>
                <div
                  className={`flex w-fit items-center justify-center rounded-[6.25rem] bg-success-90 px-3 py-1 md:p-[0.625rem]`}
                >
                  <p className="text-xs text-success-40 md:text-Medium-Body-Small">
                    ongoing
                  </p>
                </div>
              </div>
              <div>
                <p className="text-Regular-Body-Large text-neutral-40">
                  Today, I arrived at the construction site and reviewed the
                  project requirements for the electrical wiring of a
                  three-bedroom house. I inspected the materials provided,
                  verified the electrical plans, and marked out the conduit
                  routes on the walls.{" "}
                </p>
              </div>
              <div className="flex items-end gap-[2.3125rem]">
                <div className="w-full">
                  <img
                    src="/images/projectImage.svg"
                    className="h-[20.375rem] w-full rounded-[1rem] object-cover"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// const ImageSlider = ({ project }) => {
//   const NextArrow = ({ onClick }) => (
//     <button
//       className="absolute right-2 top-1/2 z-10 -translate-y-1/2 transform rounded-full bg-white/80 p-2 shadow-lg hover:bg-white md:right-4"
//       onClick={onClick}
//     >
//       <ChevronRight className="h-6 w-6 text-neutral-800 md:h-8 md:w-8" />
//     </button>
//   );

//   const PrevArrow = ({ onClick }) => (
//     <button
//       className="absolute left-2 top-1/2 z-10 -translate-y-1/2 transform rounded-full bg-white/80 p-2 shadow-lg hover:bg-white md:left-4"
//       onClick={onClick}
//     >
//       <ChevronLeft className="h-6 w-6 text-neutral-800 md:h-8 md:w-8" />
//     </button>
//   );

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     nextArrow: <NextArrow />,
//     prevArrow: <PrevArrow />,
//   };

//   return (
//     <div className="relative w-full">
//       <Slider {...settings}>
//         {project.images.map((image, index) => (
//           <div key={index} className="relative">
//             <img
//               src={image.url}
//               alt={image.caption}
//               className="h-64 w-full object-cover md:h-96"
//             />
//             <p className="w-full bg-white/80 p-2 text-center text-sm text-neutral-600 md:text-base">
//               {image.caption}
//             </p>
//           </div>
//         ))}
//       </Slider>

//       <div className="p-4 md:p-6">
//         <div className="flex flex-col justify-between gap-4 md:flex-row">
//           <div>
//             <h1 className="text-xl font-semibold md:text-2xl">
//               {project.title}
//             </h1>
//             <p className="text-neutral-600">
//               Ongoing since {project.startDate}
//             </p>
//           </div>
//           <span className="text-success-600 inline-flex h-fit rounded-full bg-[#E5F7E9] px-4 py-2">
//             {project.status}
//           </span>
//         </div>

//         <div className="mt-6">
//           <h2 className="mb-2 text-lg font-semibold md:text-xl">
//             Project Overview
//           </h2>
//           <p className="text-neutral-600">{project.overview}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const ProjectInfo = ({ features }) => (
//   <div className="p-4 md:p-6">
//     <h2 className="mb-4 text-lg font-semibold md:text-xl">Key Features</h2>
//     <div className="grid gap-6 md:grid-cols-2">
//       {features.map((feature, index) => (
//         <div key={index} className="rounded-lg p-4">
//           <h3 className="mb-2 font-medium text-neutral-800">{feature.title}</h3>
//           <p className="text-neutral-600">{feature.description}</p>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// const ActionButtons = ({ setIsCreate }) => (
//   <div className="flex flex-wrap gap-4 p-4 md:p-6">
//     <Button
//       variant="outline"
//       className="border-secondary-400 text-secondary-600 flex items-center gap-2"
//     >
//       <Pencil className="h-5 w-5" />
//       Edit Project
//     </Button>
//     <Button
//       variant="outline"
//       className="border-error-400 text-error-600 flex items-center gap-2"
//     >
//       <Trash2 className="h-5 w-5" />
//       Delete Project
//     </Button>
//     <Button
//       onClick={() => setIsCreate(false)}
//       variant="outline"
//       className="border-success-400 text-success-600 flex items-center gap-2"
//     >
//       <Check className="h-5 w-5" />
//       Mark as Completed
//     </Button>
//   </div>
// );

export default ViewProject;

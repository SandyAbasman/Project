// import { useParams } from "react-router";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Check, ChevronLeft, ChevronRight, Pencil, Trash2 } from "lucide-react";
import Button from "../../components/Button";

// Mock data for project details
const mockProjectDetails = {
  id: 1,
  title: "Construction of Builder’s Property",
  status: "ongoing",
  startDate: "May 2024",
  images: [
    { url: "/images/image1.svg", caption: "Front view of Builder’s Property" },
    {
      url: "/images/image2.svg",
      caption: "Backview view of Builder’s Property",
    },
    { url: "/images/image3.svg", caption: "Inside view of Builder’s Property" },
  ],
  overview: `The Builder’s project focuses on developing a 20-floor residential
  complex in the heart of the city. The project combines modern
  architecture with sustainable construction practices...`,
  features: [
    {
      title: "Green Building Design",
      description:
        "Incorporates energy-efficient materials and solar panels to promote sustainability.",
    },
    {
      title: "Modern Amenities",
      description:
        "Includes rooftop garden, fitness center, swimming pool, and smart home integration.",
    },
    {
      title: "Community-Centered",
      description:
        "Designed with shared community spaces and recreational areas.",
    },
    {
      title: "Premium Safety Standards",
      description:
        "State-of-the-art fire safety and earthquake-resistant structure.",
    },
  ],
};

const ViewProject = () => {
  // const { id } = useParams();
  const project = mockProjectDetails; // In real app, fetch by ID

  if (!project) return <div>Project not found</div>;

  return (
    <div className="flex h-auto w-full flex-col bg-white pb-4 md:pb-8">
      <ImageSlider project={project} />
      <ProjectInfo features={project.features} />
      <ActionButtons />
    </div>
  );
};

const ImageSlider = ({ project }) => {
  const NextArrow = ({ onClick }) => (
    <button
      className="absolute right-2 top-1/2 z-10 -translate-y-1/2 transform rounded-full bg-white/80 p-2 shadow-lg hover:bg-white md:right-4"
      onClick={onClick}
    >
      <ChevronRight className="h-6 w-6 text-neutral-800 md:h-8 md:w-8" />
    </button>
  );

  const PrevArrow = ({ onClick }) => (
    <button
      className="absolute left-2 top-1/2 z-10 -translate-y-1/2 transform rounded-full bg-white/80 p-2 shadow-lg hover:bg-white md:left-4"
      onClick={onClick}
    >
      <ChevronLeft className="h-6 w-6 text-neutral-800 md:h-8 md:w-8" />
    </button>
  );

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
        {project.images.map((image, index) => (
          <div key={index} className="relative">
            <img
              src={image.url}
              alt={image.caption}
              className="h-64 w-full object-cover md:h-96"
            />
            <p className="w-full bg-white/80 p-2 text-center text-sm text-neutral-600 md:text-base">
              {image.caption}
            </p>
          </div>
        ))}
      </Slider>

      <div className="p-4 md:p-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row">
          <div>
            <h1 className="text-xl font-semibold md:text-2xl">
              {project.title}
            </h1>
            <p className="text-neutral-600">
              Ongoing since {project.startDate}
            </p>
          </div>
          <span className="text-success-600 inline-flex h-fit rounded-full bg-[#E5F7E9] px-4 py-2">
            {project.status}
          </span>
        </div>

        <div className="mt-6">
          <h2 className="mb-2 text-lg font-semibold md:text-xl">
            Project Overview
          </h2>
          <p className="text-neutral-600">{project.overview}</p>
        </div>
      </div>
    </div>
  );
};

const ProjectInfo = ({ features }) => (
  <div className="p-4 md:p-6">
    <h2 className="mb-4 text-lg font-semibold md:text-xl">Key Features</h2>
    <div className="grid gap-6 md:grid-cols-2">
      {features.map((feature, index) => (
        <div key={index} className="rounded-lg border p-4">
          <h3 className="mb-2 font-medium text-neutral-800">{feature.title}</h3>
          <p className="text-neutral-600">{feature.description}</p>
        </div>
      ))}
    </div>
  </div>
);

const ActionButtons = () => (
  <div className="flex flex-wrap gap-4 p-4 md:p-6">
    <Button
      variant="outline"
      className="border-secondary-400 text-secondary-600 flex items-center gap-2"
    >
      <Pencil className="h-5 w-5" />
      Edit Project
    </Button>
    <Button
      variant="outline"
      className="border-error-400 text-error-600 flex items-center gap-2"
    >
      <Trash2 className="h-5 w-5" />
      Delete Project
    </Button>
    <Button
      variant="outline"
      className="border-success-400 text-success-600 flex items-center gap-2"
    >
      <Check className="h-5 w-5" />
      Mark as Completed
    </Button>
  </div>
);

export default ViewProject;

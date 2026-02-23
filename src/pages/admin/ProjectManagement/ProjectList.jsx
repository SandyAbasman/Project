import Loading from "../../../components/Loading";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, isLoading, onView, onDelete }) => {
  if (isLoading)
    return (
      <div className="flex h-auto w-full justify-center">
        <Loading />
      </div>
    );

  return (
    <div className="mt-4 flex flex-col gap-4">
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
          {projects
            .filter((n) => n.job?.user)
            .map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onView={onView}
                onDelete={onDelete}
              />
            ))}
        </div>
      ) : (
        <div className="flex h-auto w-full justify-center">
          <p>No project available</p>
        </div>
      )}
    </div>
  );
};

export default ProjectList;

import Loading from "../../../components/Loading";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, isLoading, onView, onDelete }) => {
  if (isLoading)
    return (
      <div className="flex h-auto w-full justify-center py-8">
        <Loading />
      </div>
    );

  return (
    <div className="mt-4 flex w-full flex-col gap-6">
      {projects.length > 0 ? (
        projects
          .filter((n) => n.job?.user)
          .map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onView={onView}
              onDelete={onDelete}
            />
          ))
      ) : (
        <div className="flex h-auto w-full justify-center py-8">
          <p className="text-Regular-Body-Medium text-neutral-40">
            No project available
          </p>
        </div>
      )}
    </div>
  );
};

export default ProjectList;

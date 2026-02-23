/* eslint-disable react/prop-types */
import Loading from "../../../components/Loading";
import { EmptyState } from "../../employer/EmptyState";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, isLoading, onView, onUpdate }) => {
  if (isLoading)
    return (
      <div className="grid min-h-screen w-full place-items-center">
        <Loading />
      </div>
    );

  return (
    <div className="mt-4 flex w-full flex-col justify-between gap-4">
      {projects.length > 0 ? (
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onView={onView}
              onUpdate={onUpdate}
            />
          ))}
        </div>
      ) : (
        <div className="h-auto w-full">
          <EmptyState
            img="/images/emptyJob.svg"
            description="No project available"
          />
        </div>
      )}
    </div>
  );
};

export default ProjectList;

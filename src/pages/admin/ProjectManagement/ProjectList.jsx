import Loading from "../../../components/Loading";
import { AdminEmptyState } from "../../../components/admin-empty-state";
import ProjectCard from "./ProjectCard";

const ProjectList = ({ projects, isLoading, onView, onDelete }) => {
  if (isLoading)
    return (
      <div className="flex h-auto w-full justify-center py-8">
        <Loading />
      </div>
    );

  const visibleProjects = projects.filter((n) => n.job?.user);
  const hasAnyProjects = projects.length > 0;

  return (
    <div className="mt-4 flex w-full flex-col gap-6">
      {visibleProjects.length > 0 ? (
        visibleProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onView={onView}
            onDelete={onDelete}
          />
        ))
      ) : (
        <AdminEmptyState
          hideTitle
          description={
            hasAnyProjects
              ? "No projects match your current filters or search."
              : "No projects to display yet."
          }
        />
      )}
    </div>
  );
};

export default ProjectList;

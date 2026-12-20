import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProjectCaseStudy } from "@/components/portfolio/ProjectCaseStudy";
import { projectsData } from "@/data/projects";
import { useEffect } from "react";

export const Route = createFileRoute("/_site/projects/$projectId")({
  loader: ({ params }) => {
    const currentIndex = projectsData.findIndex(p => p.id === params.projectId);
    if (currentIndex === -1) {
      throw notFound();
    }
    
    const project = projectsData[currentIndex];
    const previousId = currentIndex > 0 ? projectsData[currentIndex - 1].id : undefined;
    const nextId = currentIndex < projectsData.length - 1 ? projectsData[currentIndex + 1].id : undefined;
    
    return {
      projectId: project.id,
      projectTitle: project.title,
      projectOverview: project.overview,
      previousId,
      nextId,
    };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Project Not Found — Akash I Portfolio" }],
      };
    }
    const canonicalUrl = `https://akashportfolio-7.vercel.app/projects/${params.projectId}`;
    return {
      meta: [
        { title: `${loaderData.projectTitle} — Akash I | Project Case Study` },
        { name: "description", content: loaderData.projectOverview },
        { property: "og:title", content: `${loaderData.projectTitle} — Akash I | Project Case Study` },
        { property: "og:description", content: loaderData.projectOverview },
        { property: "og:url", content: canonicalUrl },
        { property: "og:type", content: "article" },
        { name: "twitter:title", content: `${loaderData.projectTitle} — Akash I | Project Case Study` },
        { name: "twitter:description", content: loaderData.projectOverview },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
    };
  },
  component: ProjectCaseStudyPage,
});

function ProjectCaseStudyPage() {
  const { projectId, previousId, nextId } = Route.useLoaderData();
  const project = projectsData.find((p) => p.id === projectId);
  
  // Scroll to top when navigating between projects
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) return null;

  return <ProjectCaseStudy project={project} previousId={previousId} nextId={nextId} />;
}

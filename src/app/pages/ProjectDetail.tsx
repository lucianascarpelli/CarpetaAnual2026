import { useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { GubCaseStudy } from "../components/GubCaseStudy";
import { EditorialCaseStudy } from "../components/EditorialCaseStudy";
import { useEffect } from "react";

export function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [id]);
  if (!project) return <div className="min-h-screen flex items-center justify-center">Proyecto no encontrado</div>;
  if (project.id === "gub-uy") return <GubCaseStudy />;
  return <EditorialCaseStudy key={project.id} project={project} />;
}

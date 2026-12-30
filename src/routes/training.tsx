import { createFileRoute } from "@tanstack/react-router";
import { TrainingExperience } from "../components/training-experience";
import { pageHead } from "../lib/site";
import "../styles/services-training.css";

export const Route = createFileRoute("/training")({
  head: () =>
    pageHead(
      "Generator Repair Training in Rwanda",
      "Explore generator operation, maintenance and technical training interests in Rwanda. Contact Attestar to discuss your requirements and possible arrangements.",
      "/training",
      { breadcrumb: "Technical training", image: "/images/seo-training.jpg" },
    ),
  component: Training,
});

function Training() {
  return <TrainingExperience />;
}

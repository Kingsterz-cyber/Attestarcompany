import { createFileRoute } from "@tanstack/react-router";
import { TrainingExperience } from "../components/training-experience";
import { pageHead } from "../lib/site";
import "../styles/services-training.css";

export const Route = createFileRoute("/training")({
  head: () =>
    pageHead(
      "Generator Repair & Maintenance Training in Rwanda",
      "Enquire about generator repair, operation and maintenance training in Rwanda with Attestar Company Limited. Contact our team to discuss training requirements and availability.",
      "/training",
      {
        breadcrumb: "Generator Training",
        image: "/images/seo-training.jpg",
      },
    ),
  component: Training,
});

function Training() {
  return <TrainingExperience />;
}

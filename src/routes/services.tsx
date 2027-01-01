import { createFileRoute } from "@tanstack/react-router";
import { ServicesExperience } from "../components/services-experience";
import { pageHead } from "../lib/site";
import "../styles/services-training.css";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Generator Repair & Maintenance Services in Rwanda",
      "Explore generator repair, maintenance, electrical troubleshooting and technical support in Rwanda. Contact Attestar Company Limited to enquire about generator services.",
      "/services",
      { breadcrumb: "Generator Services" },
    ),
  component: Services,
});

function Services() {
  return <ServicesExperience />;
}

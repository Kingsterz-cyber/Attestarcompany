import { createFileRoute } from "@tanstack/react-router";
import { ServicesExperience } from "../components/services-experience";
import { pageHead } from "../lib/site";
import "../styles/services-training.css";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead(
      "Generator Technical Services in Rwanda",
      "Enquire about generator repair, maintenance, electrical systems and troubleshooting in Rwanda. Discuss the equipment, service scope and availability with Attestar.",
      "/services",
      { breadcrumb: "Generator services" },
    ),
  component: Services,
});

function Services() {
  return <ServicesExperience />;
}

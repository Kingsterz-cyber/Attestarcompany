
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PageIntro } from "../components/page-intro";
import { ContactExperience } from "../components/contact-experience";
import { pageHead } from "../lib/site";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({
    subject: z.string().optional(),
  }),

  head: () =>
    pageHead(
      "Contact Attestar Company Limited in Rwanda",
      "Contact Attestar Company Limited in Rwanda for generator spare parts, filter identification, technical services and generator training enquiries. Request a quote.",
      "/contact",
      {
        breadcrumb: "Contact Attestar",
      },
    ),

  component: Contact,
});

function Contact() {
  const { subject } = Route.useSearch();

  return (
    <>
      <PageIntro
        eyebrow="CONTACT ATTESTAR COMPANY LIMITED"
        title={
          <>
            Contact Attestar
            <br />
            <span>in Rwanda.</span>
          </>
        }
        description="Contact Attestar Company Limited for generator spare parts, filter identification, technical support and generator training enquiries in Rwanda."
      />

      <ContactExperience initialSubject={subject || "General enquiry"} />
    </>
  );
}

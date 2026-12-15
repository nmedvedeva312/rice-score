import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RICE Calculator | Prioritize with confidence" },
      {
        name: "description",
        content:
          "Calculate your RICE score and make more informed product prioritization decisions.",
      },
      { property: "og:title", content: "RICE Calculator | Prioritize with confidence" },
      {
        property: "og:description",
        content:
          "Calculate your RICE score and make more informed product prioritization decisions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="h-dvh bg-background">
      <iframe
        id="rice-calculator"
        src="/rice-calculator.html"
        title="RICE Calculator"
        className="block h-full w-full border-0"
      />
    </main>
  );
}

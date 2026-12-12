import { createFileRoute } from "@tanstack/react-router";

// Fase A: el prototipo de referencia se sirve íntegro (public/restohub/) para replicarlo tal cual.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RestoHub" },
      { name: "description", content: "RestoHub · sitio web y plataforma del restaurante" },
      { property: "og:title", content: "RestoHub" },
      { property: "og:description", content: "RestoHub · sitio web y plataforma del restaurante" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/restohub/index.html"
      title="RestoHub"
      className="fixed inset-0 h-screen w-screen border-0"
    />
  );
}

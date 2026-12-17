import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/conecta/home";
import { seo } from "@/data/content";
export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Conhecer é se cuidar",
      "Informação que protege. Tecnologia que cuida. Educação em saúde sexual, prevenção e acesso ao SUS.",
    ),
  component: HomePage,
});

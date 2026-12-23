import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Todas las Guías, Códigos y Comparativas de Mandos a Distancia",
  description:
    "Explora el archivo completo de guías técnicas, tablas de códigos universales y comparativas de mandos compatibles publicados en QueMandoLeSirve.com.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasIndexPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt) || a.slug.localeCompare(b.slug);
  });

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas de Mandos"
      badge={`Archivo Verificado · ${SITE_DOMAIN}`}
      description="Rankings comerciales, análisis por código OEM, tablas de códigos universales y soluciones paso a paso para TV, aire acondicionado, proyectores, sonido y streaming."
      basePath="/guias"
      articles={articles}
      currentPage={1}
    />
  );
}

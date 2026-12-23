import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) return {};
  return {
    title: `${meta.seoTitle} — Página ${pageNum}`,
    description: meta.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/pagina/${pageNum}/` },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const articles = getPublishedArticlesByCluster(meta.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title={meta.name}
      badge={meta.badge}
      description={meta.description}
      basePath={`/categoria/${meta.id}`}
      articles={articles}
      currentPage={pageNum}
      activeClusterId={meta.id}
    />
  );
}

import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClaudeCase from "@/components/ClaudeCase";
import CookbookCase from "@/components/CookbookCase";
import MirrorCase from "@/components/MirrorCase";
import PanDeJamonCase from "@/components/PanDeJamonCase";
import PhoenixCase from "@/components/PhoenixCase";
import SatisfactoryCase from "@/components/SatisfactoryCase";
import StardewCase from "@/components/StardewCase";
import { getSiteConfig } from "@/lib/config";
import { getAllProjects } from "@/lib/projects";

const CASES: Record<string, ComponentType> = {
  "del-buico-cookbook": CookbookCase,
  "pan-de-jamon": PanDeJamonCase,
  "phoenix-home": PhoenixCase,
  "stardew-calculator": StardewCase,
  "satisfactory-factory-planning": SatisfactoryCase,
  "mirror-study": MirrorCase,
  "designing-with-ai": ClaudeCase,
};

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getAllProjects().find((entry) => entry.slug === slug);
  if (!project) return { title: "Case not found" };
  return { title: `${project.frontmatter.title} | ${getSiteConfig().name}`, description: project.frontmatter.summary };
}

export default async function PersonalCasePage({ params }: Props) {
  const { slug } = await params;
  const Case = CASES[slug];
  if (!Case) notFound();
  return <Case />;
}

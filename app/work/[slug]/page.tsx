import type { ComponentType } from "react";
import type { Metadata } from "next";
import CorporateCase from "@/components/CorporateCase";
import SafePassageCase from "@/components/SafePassageCase";
import VitalityCase from "@/components/VitalityCase";
import VmcCase from "@/components/VmcCase";
import { getSiteConfig } from "@/lib/config";
import { getAllPosts } from "@/lib/posts";

/** The featured cases each have their own layout. The rest share CorporateCase. */
const FEATURED: Record<string, ComponentType> = {
  "vmc-aesthetics": VmcCase,
  vitality: VitalityCase,
  "dine-safe-passage": SafePassageCase,
};

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getAllPosts().find((entry) => entry.slug === slug);
  if (!post) return { title: "Case not found" };
  return { title: `${post.frontmatter.title} | ${getSiteConfig().name}`, description: post.frontmatter.summary };
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const Featured = FEATURED[slug];
  return Featured ? <Featured /> : <CorporateCase slug={slug} />;
}

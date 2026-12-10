import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 200;

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

const frontmatterSchema = z.object({
  title: z.string().min(1, "El post necesita un título"),
  description: z.string().min(1, "El post necesita una descripción"),
  date: z
    .string()
    .regex(datePattern, "La fecha debe tener el formato YYYY-MM-DD"),
  updated: z
    .string()
    .regex(datePattern, "La fecha de actualización debe tener el formato YYYY-MM-DD")
    .optional(),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  coverAlt: z.string().optional(),
  draft: z.boolean().default(false),
});

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  cover?: string;
  coverAlt?: string;
  draft: boolean;
  readingTime: number;
}

export interface Post extends PostMeta {
  content: string;
}

function isDraftHidden(draft: boolean) {
  return process.env.NODE_ENV === "production" && draft;
}

function countWords(content: string) {
  return content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_~\[\]()!|-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

function readingTime(content: string) {
  return Math.max(1, Math.ceil(countWords(content) / WORDS_PER_MINUTE));
}

function parsePostFile(slug: string): Post | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const parsed = frontmatterSchema.safeParse(data);

  if (!parsed.success) {
    throw new Error(
      `Frontmatter inválido en content/blog/${slug}.mdx: ${parsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(", ")}`,
    );
  }

  const frontmatter = parsed.data;
  if (isDraftHidden(frontmatter.draft)) return null;

  return {
    slug,
    ...frontmatter,
    readingTime: readingTime(content),
    content,
  };
}

function listPostSlugs() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getAllPosts(): PostMeta[] {
  const posts: PostMeta[] = [];

  for (const slug of listPostSlugs()) {
    const post = parsePostFile(slug);
    if (!post) continue;
    const { content, ...meta } = post;
    void content;
    posts.push(meta);
  }

  return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPostBySlug(slug: string): Post | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return parsePostFile(slug);
}

export function getLatestPosts(limit: number): PostMeta[] {
  return getAllPosts().slice(0, limit);
}

export function getRelatedPosts(post: PostMeta, limit = 2): PostMeta[] {
  const others = getAllPosts().filter((item) => item.slug !== post.slug);

  return others
    .map((item) => ({
      item,
      score: item.tags.filter((tag) => post.tags.includes(tag)).length,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.item.date < b.item.date ? 1 : -1;
    })
    .slice(0, limit)
    .map(({ item }) => item);
}

export function getAdjacentPosts(post: PostMeta) {
  const posts = getAllPosts();
  const index = posts.findIndex((item) => item.slug === post.slug);
  if (index === -1) return { newer: null, older: null };

  return {
    newer: posts[index - 1] ?? null,
    older: posts[index + 1] ?? null,
  };
}

const dateFormatter = new Intl.DateTimeFormat("es-CL", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(`${iso}T00:00:00Z`));
}

export function buildPostMetadata(post: PostMeta): Metadata {
  const path = `/blog/${post.slug}`;
  const isRasterCover = post.cover
    ? /\.(jpe?g|png|webp|avif)$/i.test(post.cover)
    : false;
  const image = post.cover && isRasterCover ? post.cover : profile.profileImage;
  const imageAlt = post.coverAlt ?? post.title;

  return {
    title: `${post.title} — Blog`,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: path,
      siteName: `${profile.name} — Portafolio`,
      locale: "es_CL",
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [profile.name],
      tags: post.tags,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

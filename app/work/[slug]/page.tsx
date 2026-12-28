import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPosts } from "@/lib/posts";
import { shareDetails, sharePicture } from "@/lib/share";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

async function findPost(params: Props["params"]) {
  const { slug } = await params;
  return getPosts().find((post) => post.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await findPost(params);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/work/${post.slug}/` },
    // When the post is shared, show its own picture if it has one.
    openGraph: { ...shareDetails, images: [post.picture ?? sharePicture] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await findPost(params);
  if (!post) notFound();

  return (
    <article className="wide section page-top post">
      <Link className="back" href="/work/">
        All work
      </Link>
      <h1>{post.title}</h1>
      <p className="post-info">
        {post.label}, <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      {post.picture && (
        <Image
          className="post-picture"
          src={post.picture}
          width={1920}
          height={1200}
          alt={post.pictureText ?? ""}
          priority
        />
      )}
      <div
        className="post-text"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />
      {post.link && (
        <a
          className="button"
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          {post.linkText ?? "Visit the website"}
        </a>
      )}
    </article>
  );
}

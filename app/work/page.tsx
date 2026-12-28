import type { Metadata } from "next";
import PostRow from "@/components/PostRow";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Our work",
  description: "Websites, ads and other work by Scalar, a digital marketing agency in Nigeria.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <section className="wide section page-top">
      <h1>Our work</h1>
      <p className="lead">
        Each post says whether it is a client&apos;s job, a demo or our own.
      </p>
      <div className="post-list">
        {getPosts().map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}

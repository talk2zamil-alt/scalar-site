import type { Metadata } from "next";
import PostRow from "@/components/PostRow";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Our work",
  description: "Open and test Spice Route Kitchen, the demo booking website by Scalar, a website and automation agency in Nigeria.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <section className="wide section page-top">
      <h1>Our work</h1>
      <p className="lead">
        Start with our demo. Open it, test it and picture it with your own
        business in it.
      </p>
      <div className="post-list">
        {getPosts().map((post) => (
          <PostRow key={post.slug} post={post} />
        ))}
      </div>
    </section>
  );
}

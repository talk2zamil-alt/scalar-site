import Image from "next/image";
import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import { formatDate, type Post } from "@/lib/posts";

// One post in a list. A post without a picture still looks finished.
export default function PostRow({ post }: { post: Post }) {
  return (
    <article className={post.picture ? "post-row with-picture" : "post-row"}>
      <div>
        <h2>
          <Link href={`/work/${post.slug}/`}>{post.title}</Link>
        </h2>
        <p className="post-info">
          {post.label}, <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <p>{post.summary}</p>
        <div className="card-links">
          <Link href={`/work/${post.slug}/`}>Read more</Link>
          <WhatsAppLink
            className="want"
            message={`Hello Scalar, I saw ${post.title} and I want something like it.`}
          >
            I want something like this
          </WhatsAppLink>
        </div>
      </div>
      {post.picture && (
        <Image
          src={post.picture}
          width={1920}
          height={1200}
          alt={post.pictureText ?? ""}
        />
      )}
    </article>
  );
}

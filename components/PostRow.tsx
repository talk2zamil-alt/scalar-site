import Image from "next/image";
import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";
import { formatDate, type Post } from "@/lib/posts";

type Props = { post: Post; heading?: "h2" | "h3" };

// One post in a list. A post without a picture still looks finished.
export default function PostRow({ post, heading: Heading = "h2" }: Props) {
  return (
    <article className={post.picture ? "post-row with-picture" : "post-row"}>
      <div>
        <Heading>
          <Link href={`/work/${post.slug}/`}>{post.title}</Link>
        </Heading>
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
            Ask for one like this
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

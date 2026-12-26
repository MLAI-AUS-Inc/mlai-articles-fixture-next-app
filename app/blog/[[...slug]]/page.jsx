import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts } from '../posts';
import styles from '../blog.module.css';

const blogPath = `${process.env.PAGES_BASE_PATH || ''}/blog/`;

export function generateStaticParams() {
  return [{ slug: [] }, ...posts.map(post => ({ slug: [post.slug] }))];
}

async function getPost(params) {
  const { slug } = await params;
  if (!slug?.length) return null;
  const post = posts.find(post => post.slug === slug[0]);
  if (!post || slug.length !== 1) notFound();
  return post;
}

export async function generateMetadata({ params }) {
  const post = await getPost(params);
  if (!post) return { title: 'Blog | MLAI framework sandbox' };

  const url = `https://mlai-aus-inc.github.io${blogPath}${post.slug}/`;
  const { main } = post;
  return {
    title: post.seoTitle,
    description: post.description,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      images: main ? [{ url: new URL(main.url, url), alt: main.alt }] : [],
    },
  };
}

const day = new Intl.DateTimeFormat('en-AU', { dateStyle: 'long', timeZone: 'UTC' });

function Byline({ post }) {
  const { author, date, updated } = post;
  return (
    <p>
      {author.name && <>By {author.link ? <a href={author.link}>{author.name}</a> : author.name} · </>}
      <time dateTime={date}>{day.format(new Date(date))}</time>
      {updated && <> · Updated <time dateTime={updated}>{day.format(new Date(updated))}</time></>}
    </p>
  );
}

function Blog() {
  return (
    <>
      <h1>Blog</h1>
      {!posts.length && <p>No articles have been published yet.</p>}
      {posts.map(post => (
        <article key={post.slug}>
          <h2><a href={`${blogPath}${post.slug}/`}>{post.title}</a></h2>
          <Byline post={post} />
          <p>{post.description}</p>
        </article>
      ))}
    </>
  );
}

function Article({ post }) {
  const { main, author } = post;
  return (
    <article>
      <h1>{post.title}</h1>
      <Byline post={post} />
      {post.topics.length > 0 && <p>{post.topics.join(' · ')}</p>}
      {main && (
        <figure>
          <img src={main.url} alt={main.alt} width={main.width} height={main.height} />
          {main.caption && <figcaption>{main.caption}</figcaption>}
        </figure>
      )}
      <div className={styles.body} dangerouslySetInnerHTML={{ __html: post.html }} />
      {(author.bio || author.role || author.picture) && (
        <footer className={styles.author}>
          {author.picture && <img src={author.picture} alt={author.name} width="72" />}
          <div>
            <strong>{author.name}</strong>{author.role && `, ${author.role}`}
            {author.bio && <p>{author.bio}</p>}
          </div>
        </footer>
      )}
    </article>
  );
}

export default async function Page({ params }) {
  const post = await getPost(params);
  return (
    <main className={styles.blog}>
      <nav>
        <Link href="/">MLAI framework sandbox</Link>
        {post && <> / <Link href="/blog">Blog</Link></>}
      </nav>
      {post ? <Article post={post} /> : <Blog />}
    </main>
  );
}

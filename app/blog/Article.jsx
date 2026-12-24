import Link from 'next/link';
import styles from './blog.module.css';

function assetUrl(slug, path) {
  const base = `https://mlai-aus-inc.github.io${process.env.PAGES_BASE_PATH || ''}/blog/${slug}/`;
  return new URL(path, base);
}

export function articleMetadata({ title, seoTitle, description, picture, slug }) {
  return {
    title: seoTitle || title,
    description,
    openGraph: {
      type: 'article',
      title,
      description,
      images: picture ? [{ url: assetUrl(slug, picture.url).href, alt: picture.alt }] : [],
    },
  };
}

export function ArticleDate({ date }) {
  return (
    <time dateTime={date}>
      {new Date(date).toLocaleDateString('en-AU', { dateStyle: 'long', timeZone: 'UTC' })}
    </time>
  );
}

export default function Article({ post }) {
  const { title, date, updated, author, picture, html } = post;
  return (
    <main className={styles.page}>
      <Link href="/blog">Blog</Link>
      <article>
        <h1>{title}</h1>
        <p>
          {author.picture && <img className={styles.portrait} src={assetUrl(post.slug, author.picture).pathname} alt="" />}
          By {author.link ? <a href={author.link}>{author.name}</a> : author.name}
          {author.role && `, ${author.role}`} · <ArticleDate date={date} />
          {updated && <> (updated <ArticleDate date={updated} />)</>}
        </p>
        {picture && (
          <figure>
            <img src={assetUrl(post.slug, picture.url).pathname} alt={picture.alt} width={picture.width} height={picture.height} />
            {picture.caption && <figcaption>{picture.caption}</figcaption>}
          </figure>
        )}
        <div dangerouslySetInnerHTML={{ __html: html }} />
        {author.bio && <footer><p>{author.bio}</p></footer>}
      </article>
    </main>
  );
}

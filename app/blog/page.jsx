import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import Link from 'next/link';
import { ArticleDate } from './Article';
import styles from './blog.module.css';

export const metadata = { title: 'Blog' };

function getArticles() {
  const blog = path.join(process.cwd(), 'app/blog');
  const articles = [];
  for (const slug of readdirSync(blog)) {
    const file = path.join(blog, slug, 'article.json');
    if (existsSync(file)) {
      const { title, date, description } = JSON.parse(readFileSync(file, 'utf8'));
      articles.push({ slug, title, date, description });
    }
  }
  return articles.sort((a, b) => b.date.localeCompare(a.date));
}

export default function Blog() {
  const articles = getArticles();
  return (
    <main className={styles.page}>
      <Link href="/">Home</Link>
      <h1>Blog</h1>
      {!articles.length && <p>No articles have been published yet.</p>}
      {articles.map(({ slug, title, date, description }) => (
        <article key={slug}>
          <h2><Link prefetch={false} href={`/blog/${slug}`}>{title}</Link></h2>
          <ArticleDate date={date} />
          <p>{description}</p>
        </article>
      ))}
    </main>
  );
}

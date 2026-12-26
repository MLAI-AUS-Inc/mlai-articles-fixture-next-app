import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <h1>MLAI framework sandbox</h1>
      <p>A website used to verify one-click article preparation.</p>
      <nav><Link href="/blog">Blog</Link></nav>
    </main>
  );
}

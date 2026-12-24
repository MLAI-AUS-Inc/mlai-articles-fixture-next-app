import Article, { articleMetadata } from '../Article';
import post from './article.json';

export const metadata = articleMetadata(post);

export default function Page() {
  return <Article post={post} />;
}

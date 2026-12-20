import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import { getPost } from '~/lib/posts';

export default function Post() {
  const params = useParams();
  const post = getPost(params.slug);
  return (
    <>
      <Title>{post.title}</Title>
      <Meta name="description" content={post.description} />
<main id="main">
    <article class="post">
      <header class="page-head post-head">
        <div class="glow" aria-hidden="true"></div>
        <div class="wrap">
          <p class="kicker"><span class="dot" aria-hidden="true"></span>Booth notes</p>
          <h1>{post.title}</h1>
          <p class="lead">{post.description}</p>
          <p class="post-meta"><span>Sublevel Audio</span><span>{post.date}</span></p>
        </div>
      </header>

      <div class="wrap post-lead">
        <img src={post.cover} alt={post.alt} width="800" height="600" />
      </div>

      <div class="wrap">
        <div class="post-body" innerHTML={post.content} />
        <a class="link-arrow post-back" href="/blog/">← Back to the blog</a>
      </div>
    </article>
  </main>
    </>
  );
}

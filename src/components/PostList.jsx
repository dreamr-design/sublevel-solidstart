export default function PostList(props) {
  return (
<main id="main">
    <section class="page-head">
      <div class="glow" aria-hidden="true"></div>
      <div class="wrap">
        <p class="kicker"><span class="dot" aria-hidden="true"></span>The blog</p>
        <h1>Notes from the booth. <span class="muted">Written after the set.</span></h1>
        <p class="lead">How our producers build packs, prep sets and clear samples for release, written by the people whose names are on the sounds.</p>
      </div>
    </section>

    <section class="section section--flush" aria-labelledby="posts-title">
      <div class="wrap">
        <h2 class="sr-only" id="posts-title">Latest posts</h2>
        <div class="posts">
          {props.posts.map((post) => (
            <article class="post-card reveal">
              <div class="cover"><img src={post.cover} alt={post.alt} width="800" height="600" loading="lazy" /></div>
              <div class="post-card__body">
                <p class="post-card__tag">Booth notes</p>
                <h2 class="post-card__title"><a href={post.url}>{post.title}</a></h2>
                <p class="post-card__excerpt">{post.description}</p>
                <p class="post-card__meta"><span>Sublevel Audio</span><span class="post-card__date">{post.date}</span></p>
              </div>
            </article>
          ))}
        </div>

        <nav class="pagination" aria-label="Blog pages">
          {props.paginator.prev && (<><a class="pagination__step" href={props.paginator.prev}>← Newer</a></>)}{' '}
          {props.paginator.next && (<><a class="pagination__step pagination__step--older" href={props.paginator.next}>Older →</a></>)}
        </nav>
      </div>
    </section>
  </main>
  );
}

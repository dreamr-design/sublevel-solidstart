import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import PostList from '~/components/PostList';
import { listPage } from '~/lib/posts';

export default function BlogPage() {
  const params = useParams();
  return (
    <>
      <Title>{"Blog · Sublevel Audio"}</Title>
      <Meta name="description" content={"Notes from the booth: how our producers build sample packs, prep DJ sets, mix in key and clear samples for release, written by the people who make the sounds."} />
      <PostList {...listPage(Number(params.number))} />
    </>
  );
}

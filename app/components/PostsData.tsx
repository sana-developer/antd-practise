'use client'
import { useQuery } from '@tanstack/react-query'
import { getPosts } from '@/services/api';

export const PostsData = () => {

    const { data } = useQuery({
        queryKey: ['posts'],
        queryFn: getPosts,
    })

    console.log(data);

  return (
    <div>
        PostsData
        {data?.map((post: any) => (
        <ul key={post.id}>
          <li>{post.title}</li>
        </ul>
      ))}
    </div>
  )
}

'use client'
import { useQuery } from '@tanstack/react-query'
import { getPosts } from '@/services/api';
import { Spin } from 'antd';
import { useRouter } from 'next/navigation';

export const PostsData = () => {
  const router = useRouter();

    const { data, isLoading } = useQuery({
        queryKey: ['posts'],
        queryFn: getPosts,
    })

    console.log(data);


  if(isLoading) return <Spin />

  return (
    <div>
        PostsData
        {data?.map((post: any) => (
        <ul key={post.id} className='border-b border-white p-3 hover:cursor-pointer'   onClick={() => router.push(`/cardDetail/${post.id}`)}>
          <li>{post.title}</li>
        </ul>
      ))}
    </div>
  )
}

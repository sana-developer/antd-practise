"use client";
import { getPost } from "@/services/api";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useParams } from "next/navigation";

const cardDetail = () => {
  const { id } = useParams();

  const queryClient = useQueryClient();

  queryClient.setQueryData(["posts"], (currentData) => {
    return currentData?.filter((post) => post.id !== id);
  });

  const { data, isPending, error } = useQuery({
    queryKey: ["post", id],
    queryFn: () => getPost(id),
    placeholderData: keepPreviousData,
  });

  const updateMutate = useMutation({
    mutationFn: ({ id, body }) => updatePost(id, body),
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const previousData = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], optimisticData);

      return { previousData };
    },

    onError: (_err, _vars, context) => {
      queryClient.setQueryData(["posts"], context?.previousData);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc">
      <div>cardDetail</div>
      <div>
        <button
          onClick={() =>
            updateMutate.mutate({
              id: data.id,
              body: {
                title: data.title,
                body: data.body,
              },
            })
          }
        >
          Update post
        </button>
        <h1>{data?.title}</h1>
        <p>{data?.body}</p>
      </div>
    </div>
  );
};

export default cardDetail;

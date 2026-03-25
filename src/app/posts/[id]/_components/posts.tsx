import { PostProps } from "../../page";

export async function PostInfo({id}: {id: string}) {
    
    await new Promise(resolve => setTimeout(resolve, 4000))
    
    const response = await fetch(`https://dummyjson.com/posts/${id}`);
    const data: PostProps = await response.json();
    
    return (
        <div className="mx-2 bg-gray-200 rounded-md p-4">
            <h2 className="font-bold text-xl mb-3">{data.title}</h2>
            <p>{data.body}</p>
        </div>
    )
}
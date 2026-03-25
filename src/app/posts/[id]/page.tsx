import { PostProps } from "../page";
import { PostInfo } from "./_components/posts";
import { Suspense } from "react";

export default async function DetailPost({params}: {params: Promise<{id: string}>}) {
    
    const { id } = await params;
    
    await new Promise(resolve => setTimeout(resolve, 2000))

    const response = await fetch(`https://dummyjson.com/posts/${id}`);
    const data: PostProps = await response.json();

    return (
        <div>
            <p className="font-bold text-3xl text-center mb-3">Detalhes do post: {id}</p>

            <Suspense fallback={<h1>Carregando...</h1>}>
                <PostInfo id={id}/>
            </Suspense>
        </div>
    )
}
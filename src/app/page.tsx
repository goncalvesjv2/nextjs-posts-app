import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: 'Home',
  description: 'Aprendendo Next.js'
}

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center">Página Home</h1>
      <div className="flex justify-center items-center h-100">
        <Link href={"/posts"} className="bg-blue-500 text-white px-4 py-2">Ver posts</Link>
      </div>
    </div>
  );
}

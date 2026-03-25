import Link from "next/link";

export function Header() {
    return (
        <header className="flex justify-between items-center bg-black text-white p-5 mb-5 font-bold">
            <div>
                Next.js
            </div>

            <nav>
                <ul className="flex gap-4">
                    <li>
                        <Link href="/">Home</Link>
                    </li>

                    <li>
                        <Link href="/posts">Posts</Link>
                    </li>

                    <li>
                        <Link href="/dashboard">Dashboard</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}
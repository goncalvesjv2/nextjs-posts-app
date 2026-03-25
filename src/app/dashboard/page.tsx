import { Metadata } from "next"

export const metadata: Metadata = {
    title: 'Dashboard'
}

export default function Dashboard() {
    return (
        <div>
            <h1 className="text-3xl text-center font-bold">Página Dashboard</h1>
        </div>
    )
}
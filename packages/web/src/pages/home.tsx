import { Title } from "@/components/ui/title"
import { useAppStore } from "@/store"

export function HomePage() {
    const {user} = useAppStore()

    return <div className="container mx-auto p-4 space-y-8">
        <section>
            <div className="flex gap-4 items-center mb-4">
                <Title variant={"h1"}>Hello {user?.id}</Title>
            </div>
        </section>
    </div>
}
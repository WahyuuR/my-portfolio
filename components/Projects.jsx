import { Card, CardContent } from "@/components/ui/card";

const projects = [
    { title: "Portfolio Website", desc: "Web pribadi menggunakan Next.js + Tailwind + Framer Motion." },
    { title: "Dashboard Admin", desc: "Dashboard interaktif dengan grafik dan autentikasi." },
    { title: "API Movie Finder", desc: "Aplikasi pencari film menggunakan API publik dan Next.js." },
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 bg-gray-950 text-gray-100">
            <div className="max-w-5xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-12">Proyek Saya</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {projects.map((proj, i) => (
                        <Card key={i} className="bg-gray-900 border-gray-800 hover:border-blue-400 transition">
                            <CardContent className="p-6">
                                <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
                                <p className="text-gray-400">{proj.desc}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

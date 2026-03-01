import SectionWrapper from "./SectionWrapper";

export default function Projects() {
    const projects = [
        {
            title: "Food connect",
            desc: "Food Connect is a platform that connects food donors with people in need to reduce food wastage and support hunger relief through easy coordination.",
        },
        {
            title: "muscify",
            desc: "Muscify is a music streaming platform that allows users to discover, play, and organize songs with a simple and personalized listening experience.",
        },
    ];

    return (
        <section id="projects" className="py-20 px-6">
            <SectionWrapper>
                <div className="max-w-5xl mx-auto backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8">
                    <h2 className="text-3xl font-bold mb-6">Projects</h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        {projects.map((p, i) => (
                            <div
                                key={i}
                                className="p-6 rounded-xl bg-white/20 backdrop-blur-md hover:scale-105 transition"
                            >
                                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                                <p className="opacity-80">{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>
        </section>
    );
}
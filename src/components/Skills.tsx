import SectionWrapper from "./SectionWrapper";
import { Code, Database, Globe } from "lucide-react";

export default function Skills() {
    const skills = [
        { name: "Frontend Development", icon: <Globe /> },
        { name: "React & TypeScript", icon: <Code /> },
        { name: "Database & Backend Basics", icon: <Database /> },
    ];

    return (
        <section id="skills" className="py-20 px-6">
            <SectionWrapper>
                <div className="max-w-5xl mx-auto backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8">
                    <h2 className="text-3xl font-bold mb-6">Skills</h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        {skills.map((s, i) => (
                            <div
                                key={i}
                                className="p-6 rounded-xl bg-white/20 backdrop-blur-md hover:scale-105 transition"
                            >
                                <div className="mb-2">{s.icon}</div>
                                {s.name}
                            </div>
                        ))}
                    </div>
                </div>
            </SectionWrapper>
        </section>
    );
}
import { Github, Linkedin, Mail } from "lucide-react";
import SectionWrapper from "./SectionWrapper";

export default function Contact() {
    const contacts = [
        {
            icon: <Github size={28} />,
            link: "https://github.com/Nandeshkamble46/",
        },
        {
            icon: <Linkedin size={28} />,
            link: "https://www.linkedin.com/in/nandeshkamble/",
        },
        {
            icon: <Mail size={28} />,
            link: "mailto:nandeshkamble9743@gmail.com",
        },
    ];

    return (
        <section id="contact" className="py-20 px-6">
            <SectionWrapper>
                <div className="max-w-3xl mx-auto backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-10 text-center">

                    <h2 className="text-3xl font-bold mb-4">Get In Touch</h2>

                    <p className="opacity-70 mb-8">
                        Feel free to connect with me through any platform below.
                    </p>

                    <div className="flex justify-center gap-6">
                        {contacts.map((item, i) => (
                            <a
                                key={i}
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-5 rounded-xl bg-white/20 backdrop-blur-md 
                border border-white/30 hover:scale-110 hover:bg-white/30 
                transition duration-300"
                            >
                                {item.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </SectionWrapper>
        </section>
    );
}
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 px-6">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="max-w-5xl mx-auto backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8"
            >
                <h2 className="text-3xl font-bold mb-6">About Me</h2>

                <p className="mb-4 opacity-80">
                    I am a passionate technology enthusiast currently pursuing my Master
                    of Computer Applications.
                </p>

                <p className="mb-4 opacity-80">
                    My interests include frontend development. I am continuously improving my skills to become a
                    professional developer and contribute to innovative projects.
                </p>

                <h3 className="text-2xl font-semibold mt-6 mb-3">Education</h3>

                <ul className="opacity-80">
                    <li>BCA — Divekar BCA College</li>
                    <li>MCA — MIT Kundapur</li>
                </ul>
            </motion.div>
        </section>
    );
}
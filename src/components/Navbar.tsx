import { useEffect, useState } from "react";


export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        window.addEventListener("scroll", () => {
            setScrolled(window.scrollY > 20);
        });
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition ${scrolled
                ? "backdrop-blur-xl bg-white/10 border-b border-white/20"
                : ""
                }`}
        >
            <div className="max-w-6xl mx-auto flex justify-between p-4">
                <h1 className="font-bold text-xl">Nandesh</h1>

                <div className="flex gap-6 items-center">
                    <a href="#home">Home</a>
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#contact">Contact</a>

                </div>
            </div>
        </nav>
    );
}
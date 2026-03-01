import { Typewriter } from "react-simple-typewriter";
import SectionWrapper from "./SectionWrapper";


export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center px-6"
        >
            <SectionWrapper>
                <div
                    className="text-center backdrop-blur-xl bg-white/10 
          border border-white/20 rounded-2xl p-10 max-w-3xl"
                >

                    <img
                        src="/profile.JPG"
                        alt="Nandesh"
                        className="w-36 h-36 object-cover rounded-full mx-auto mb-6 
            border-4 border-white/30 shadow-lg"
                    />

                    {/* Name */}
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Hi, I'm Nandesh
                    </h1>

                    {/* Typing Effect */}
                    <span className="text-xl md:text-2xl text-purple-200">
                        <Typewriter
                            words={[
                                "Frontend Developer",
                                "Tech Enthusiast",
                            ]}
                            loop={true}
                            cursor
                            cursorStyle="|"
                            typeSpeed={70}
                            deleteSpeed={40}
                            delaySpeed={1500}
                        />
                    </span>

                    {/* Description */}
                    <p className="mt-6 opacity-80 max-w-xl mx-auto">
                        Passionate about building modern, responsive, and user-friendly web
                        applications using the latest technologies. I enjoy turning ideas
                        into real-world digital experiences.
                    </p>
                </div>
            </SectionWrapper>
        </section>
    );
}
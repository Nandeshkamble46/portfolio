export default function Background() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute w-125 h-125 bg-purple-500 rounded-full blur-3xl opacity-30 -top-25 -left-25 animate-pulse"></div>
            <div className="absolute w-100 h-100 bg-pink-500 rounded-full blur-3xl opacity-30 -bottom-25 -right-25 animate-pulse"></div>
            <div className="absolute w-75 h-75 bg-indigo-500 rounded-full blur-3xl opacity-30 top-[50%] left-[50%] animate-pulse"></div>
        </div>
    );
}
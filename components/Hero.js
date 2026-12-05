import Icon from './icons';

export default function Hero() {
    return (
        <section className="flex flex-col items-center px-4">
            <div className="relative w-fit flex flex-col items-start text-left p-6">
                {/* Brilho orgânico no fundo */}
                <div className="absolute -inset-2 bg-purple-700/20 blur-3xl rounded-full -z-10 pointer-events-none" />
                
                <p className="text-md md:text-lg text-purple-500 font-serif">Olá, eu sou</p>
                <h1 className="text-4xl md:text-6xl font-bold">
                    Guilherme <span className="text-purple-700">Isnard</span>
                </h1>
                <h2 className="text-lg md:text-xl text-gray-300 font-sans mt-1">
                    Software Developer | HTML • Tailwind CSS • JavaScript • React • Next.js &amp; Node.js
                </h2>
                <p className="text-md md:text-lg text-gray-400 font-sans mt-1">
                    Transformo ideias em experiências modernas e bem estruturadas.
                </p>
                
            <div className="flex gap-4 mt-6">
                <a href="#projetos" className="bg-purple-700 hover:bg-purple-600 text-white font-bold py-2 px-4 rounded-full transition duration-300">
                    Ver Projetos
                </a>
                <a href="https://github.com/guilhermeisnard" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-transparent hover:bg-purple-600 text-purple-700 hover:text-white font-bold py-2 px-4 border border-purple-700 rounded-full transition duration-300">
                    <Icon name="github" className="w-6 h-6 ml-1" /> Meu GitHub
                </a>
            </div>
            </div>
        </section>
    )
}

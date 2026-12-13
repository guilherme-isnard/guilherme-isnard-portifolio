export default function About() {
    return(
        <section className="flex flex-col items-center px-4 py-12">
            <div className="relative w-fit flex flex-col items-center text-left p-6">
                <h2 className="text-3xl md:text-4xl font-bold text-purple-800">
                    Sobre Mim
                </h2>
                <div className="p-6 flex flex-col gap-4 mt-6 max-w-3xl mx-auto space-y-4 text-center">
                    <p className="text-lg text-gray-400">
                        Sou desenvolvedor de software autodidata, movido pelo prazer de transformar ideias em soluções digitais.
                    </p>
                    <p className="text-lg text-gray-400">
                        Utilizo tecnologias como JavaScript, React e Next.js para criar soluções digitais organizadas, intuitivas e pensadas para atender às necessidades de cada projeto.
                    </p>
                    <p className="text-lg text-gray-400">
                       Acredito que a tecnologia deve resolver problemas reais. Por isso, uno aprendizado contínuo e atenção aos detalhes para transformar ideias e necessidades em soluções digitais.
                    </p>
                </div>
            </div>
        </section>
    )
}
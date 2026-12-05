export default function Navbar() {
  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
     <div className="flex gap-6 text-sm text-neutral-400 border border-gray-700 rounded-xl p-3 bg-black/20 backdrop-blur-sm  hover:border-purple-700 hover:shadow-md hover:shadow-purple-700 transition duration-300">
        <a href="#about" className="transition hover:text-purple-600">
          Sobre
        </a>

        <a href="#projects" className="transition hover:text-purple-600">
          Projetos
        </a>

        <a href="#contact" className="transition hover:text-purple-600">
          Contato
        </a>

        <a href="https://github.com/guilhermeisnard" target="_blank" rel="noopener noreferrer" className="transition hover:text-purple-600">
          GitHub
        </a>
      </div>
    </nav>
  );
}
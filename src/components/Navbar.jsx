

function Navbar() {
    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-200">
            <div className="text-xl font-extrabold text-verde">
                TechStore Pro
            </div>
            <ul className=" hidden md:flex gap-6 text-sm font-semibold text-texto">
                <li className="cursor-pointer">Inicio</li>
                <li className="cursor-pointer">Productos</li>
                <li className="cursor-pointer">Nosotros</li>
                <li className="cursor-pointer">Contacto</li>
            </ul>
            <button className="bg-verde text-white py-2 px-5 rounded-lg font-bold text-sm hover:bg-verde-dark cursor-pointer shadow-lg active:shadow-none active:scale-95 duration-200 transition-all">
                Entrar
            </button>
        </nav>
    );
}

export default Navbar;
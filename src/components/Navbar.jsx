import React from "react";

const Navbar = () => {
  return (
    <nav className="fixed w-full z-50 bg-[#0f172a]/80 backdrop-blur-xl text-white py-5 px-6 border-b border-white/5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* --- LOGO CON ENLACE AL INICIO --- */}
        <a
          href="#inicio"
          className="flex items-center gap-2 group cursor-pointer transition-all active:scale-95"
          aria-label="Ir al inicio"
        >
          {/* El símbolo </> que cambia de tamaño al pasar el mouse */}
          <span className="text-blue-500 font-black text-2xl group-hover:scale-110 transition-transform duration-300">
            {"</>"}
          </span>

          {/* El texto COD (blanco) e IVA (azul) */}
          <h2 className="text-2xl font-bold tracking-tighter">
            <span className="text-white group-hover:text-blue-200 transition-colors">
              COD
            </span>
            <span className="text-blue-500">IVA</span>
          </h2>
        </a>

        {/* Menú de Navegación */}
        <div className="hidden md:flex gap-10 font-semibold text-sm uppercase tracking-widest">
          <a
            href="#inicio"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            Inicio
          </a>
          <a
            href="#servicios"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            Servicios
          </a>
          <a
            href="#contacto"
            className="text-slate-400 hover:text-blue-400 transition-colors"
          >
            Contacto
          </a>
        </div>

        {/* Botón de Acción Rápida */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/+584124850238"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 border border-blue-500/50 text-blue-400 rounded-lg text-sm font-bold hover:bg-blue-500 hover:text-white transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)]"
          >
            Presupuesto
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

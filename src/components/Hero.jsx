import React from "react";
import { MessageCircle, ChevronRight } from "lucide-react";

const Hero = () => {
  const whatsappNumber = "+584124850238";

  return (
    // Añadimos id="inicio" para el scroll y subimos el padding top por el navbar fixed
    <section
      id="inicio"
      className="relative min-h-screen flex items-center bg-[#0f172a] overflow-hidden pt-28 pb-20"
    >
      {/* --- CAPA DE IMAGEN DE FONDO (Punto 2) --- */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop" // Reemplazar por la ruta de tu imagen local si prefieres
          alt="Programador CODIVA"
          className="w-full h-full object-cover object-center"
          style={{
            // Este efecto crea un degradado que funde la imagen con el fondo oscuro
            WebkitMaskImage:
              "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 50%, rgba(0,0,0,0) 100%), linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 50%, rgba(0,0,0,0) 100%), linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
            WebkitMaskComposite: "source-in",
            maskComposite: "intersect",
          }}
        />
      </div>

      {/* Luces de fondo (Aurora Effect) - Las mantenemos sobre la imagen */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/40 blur-[120px] rounded-full z-1"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/30 blur-[120px] rounded-full z-1"></div>

      {/* Contenido principal - Subimos el z-index para que esté sobre la imagen */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[1.05]">
          Tu visión, <br /> hecha{" "}
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
            código.
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
          Diseñamos soluciones digitales de alto impacto. Desde webs
          corporativas hasta sistemas integrados con Inteligencia Artificial.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-10 py-5 bg-blue-600 rounded-2xl font-bold text-white transition-all hover:bg-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.5)] transform hover:scale-105"
          >
            <span className="flex items-center gap-2 text-lg">
              Hablemos de tu proyecto <MessageCircle size={22} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

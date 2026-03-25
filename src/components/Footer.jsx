import React from "react";
// Mantenemos la importación segura como 'Icons' para evitar errores de nombres
import * as Icons from "lucide-react";

const Footer = () => {
  const whatsappNumber = "+584124850238";
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contacto"
      className="bg-[#0b1120] text-white pt-24 pb-12 px-6 border-t border-white/5 relative overflow-hidden"
    >
      {/* Sutil gradiente de fondo para dar profundidad tecnológica */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none"></div>

      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
        {/* --- NUEVO TÍTULO ENFOCADO (Sustituye a la Navegación) --- */}

        <h4 className="relative text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 font-black text-xs uppercase tracking-[0.8em] mb-12 after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-12 after:h-[1px] after:bg-blue-500/30">
          ¡Potencia tu negocio hoy mismo!
        </h4>

        {/* --- ICONOS DE CONTACTO (Mantenemos el diseño pro) --- */}
        <div className="flex gap-6 mb-20">
          {/* WhatsApp con validación de icono */}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-green-400 hover:border-green-400/50 hover:bg-green-400/5 transition-all duration-300 group shadow-lg"
            title="WhatsApp"
          >
            {Icons.MessageCircle ? (
              <Icons.MessageCircle
                size={32}
                className="group-hover:scale-110 transition-transform"
              />
            ) : (
              "WA"
            )}
          </a>

          {/* Email con validación de icono */}
          <a
            href="mailto:codiva.services@gmail.com"
            className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-blue-400 hover:border-blue-400/50 hover:bg-blue-400/5 transition-all duration-300 group shadow-lg"
            title="Enviar Correo"
          >
            {Icons.Mail ? (
              <Icons.Mail
                size={32}
                className="group-hover:scale-110 transition-transform"
              />
            ) : (
              "Mail"
            )}
          </a>

          {/* GitHub con validación doble */}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all duration-300 group shadow-lg"
            title="GitHub"
          >
            {Icons.GitHub ? (
              <Icons.GitHub
                size={32}
                className="group-hover:scale-110 transition-transform"
              />
            ) : Icons.Github ? (
              <Icons.Github
                size={32}
                className="group-hover:scale-110 transition-transform"
              />
            ) : (
              "GH"
            )}
          </a>
        </div>

        {/* --- BARRA FINAL (Limpia y Centrada) --- */}
        <div className="w-full pt-10 border-t border-white/5 flex flex-col items-center gap-6">
          <div className="flex flex-col items-center">
            <p className="text-slate-600 text-[10px] tracking-[0.3em] uppercase font-black">
              © {currentYear} CODIVA SOLUTIONS
            </p>
            {/* Eslogan discreto de la marca */}
            <p className="text-slate-700 text-[9px] uppercase tracking-[0.5em] font-bold mt-2.5">
              Tu visión, hecha código
            </p>
          </div>

          {/* Botón de "Volver Arriba" sutil */}
          <a
            href="#inicio"
            className="mt-3 p-3.5 bg-blue-600/5 text-blue-500/50 rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-90 border border-white/5 group"
            title="Volver Arriba"
          >
            {Icons.ArrowUp ? (
              <Icons.ArrowUp
                size={18}
                className="group-hover:-translate-y-0.5 transition-transform"
              />
            ) : (
              "↑"
            )}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

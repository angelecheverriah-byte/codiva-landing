import React from "react";
import { Monitor, Cpu, Layers } from "lucide-react";

const ServiceCard = ({ icon: Icon, title, description, step }) => (
  <div className="group relative p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:border-blue-500/50 transition-all duration-500">
    <div className="absolute top-4 right-6 text-5xl font-black text-white/5 group-hover:text-blue-500/10 transition-colors">
      {step}
    </div>
    <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-500">
      <Icon className="text-blue-400 group-hover:text-white" size={30} />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
      {description}
    </p>
  </div>
);

const Services = () => {
  return (
    <section id="servicios" className="py-32 bg-[#0f172a] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-4">
              Servicios Especializados
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white">
              Lo que podemos construir para ti
            </h3>
          </div>
          <p className="text-slate-400 max-w-sm">
            Combinamos diseño intuitivo con arquitectura de software robusta
            para escalar tu negocio.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <ServiceCard
            step="01"
            icon={Monitor}
            title="Webs Corporativas"
            description="Sitios dinámicos optimizados para SEO y conversión. La mejor cara para tu empresa."
          />
          <ServiceCard
            step="02"
            icon={Cpu}
            title="Sistemas con IA"
            description="Integramos modelos inteligentes para automatizar flujos de trabajo y análisis de datos."
          />
          <ServiceCard
            step="03"
            icon={Layers}
            title="Sistemas a Medida"
            description="Software robusto (ERP, CRM, Inventarios) diseñado específicamente para tus reglas de negocio."
          />
        </div>
      </div>
    </section>
  );
};

export default Services;

import React from 'react';
import { Stethoscope, Syringe, AlertCircle, Activity, Shield, Heart } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Stethoscope className="w-10 h-10" />,
      title: "Consulta General",
      description: "Exámenes completos y diagnósticos precisos para mantener a tu mascota saludable",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: <Syringe className="w-10 h-10" />,
      title: "Vacunación",
      description: "Programa completo de vacunas para proteger a tu mascota de enfermedades",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: <AlertCircle className="w-10 h-10" />,
      title: "Urgencias Veterinarias",
      description: "Atención inmediata 24/7 para emergencias y situaciones críticas",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      iconColor: "text-red-600"
    },
    {
      icon: <Activity className="w-10 h-10" />,
      title: "Diagnóstico y Tratamiento",
      description: "Equipos modernos para análisis clínicos y tratamientos especializados",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Atención Preventiva",
      description: "Programas de prevención y cuidado continuo para una vida más larga y saludable",
      color: "from-amber-500 to-amber-600",
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600"
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Cuidado Integral",
      description: "Asesoría nutricional, desparasitación y seguimiento personalizado",
      color: "from-pink-500 to-pink-600",
      bgColor: "bg-pink-50",
      iconColor: "text-pink-600"
    }
  ];

  return (
    <section id="servicios" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary-200 rounded-full filter blur-3xl opacity-20 animate-float"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-200 rounded-full filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Encabezado de sección */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4 animate-fade-in">
              Nuestros Servicios
            </span>
            <h2 className="section-title animate-slide-up">
              Atención Veterinaria{' '}
              <span className="text-gradient">Completa</span>
            </h2>
            <p className="section-subtitle mt-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Servicios profesionales diseñados para el bienestar integral de tu mascota
            </p>
          </div>

          {/* Grid de servicios */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group relative animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card con efecto de hover */}
                <div className="card p-8 h-full relative overflow-hidden group-hover:shadow-2xl transition-all duration-500">
                  
                  {/* Gradiente de fondo al hacer hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  
                  {/* Contenido */}
                  <div className="relative z-10">
                    {/* Icono */}
                    <div className={`inline-flex items-center justify-center w-20 h-20 ${service.bgColor} ${service.iconColor} rounded-2xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                      {service.icon}
                    </div>
                    
                    {/* Título */}
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    
                    {/* Descripción */}
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Decoración inferior */}
                    <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${service.color} w-0 group-hover:w-full transition-all duration-500`}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
              {/* Patrón decorativo */}
              <div className="absolute inset-0 bg-pattern opacity-10"></div>
              
              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  ¿Necesitas atención veterinaria?
                </h3>
                <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                  Nuestro equipo está listo para atender a tu mascota con el profesionalismo y cariño que merece
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="tel:9717146336"
                    className="inline-flex items-center justify-center gap-2 bg-white text-primary-600 font-bold py-4 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
                  >
                    <Stethoscope className="w-6 h-6" />
                    Llamar Ahora
                  </a>
                  <a 
                    href="https://wa.me/529717146336"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-bold py-4 px-8 rounded-full hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-xl"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;

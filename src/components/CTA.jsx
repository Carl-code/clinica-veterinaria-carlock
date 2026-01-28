import React from 'react';
import { Phone, MessageCircle, Calendar, Heart } from 'lucide-react';

const CTA = () => {
  return (
    <section id="contacto" className="py-20 md:py-32 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
      {/* Elementos decorativos animados */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full animate-float"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/5 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/3 right-1/3 w-36 h-36 bg-white/5 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      {/* Patrón de fondo */}
      <div className="absolute inset-0 bg-pattern opacity-10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Icono decorativo */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-8 animate-bounce-slow">
            <Heart className="w-10 h-10 text-white" />
          </div>

          {/* Título principal */}
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in">
            Tu mascota merece el{' '}
            <span className="inline-block bg-white/20 px-4 py-1 rounded-full">
              mejor cuidado
            </span>
          </h2>

          {/* Subtítulo emocional */}
          <p className="text-xl md:text-2xl text-white/90 mb-4 leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            No esperes a que sea demasiado tarde
          </p>
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.3s' }}>
            Agenda una consulta hoy mismo y asegura la salud y bienestar de tu compañero más fiel. 
            Estamos aquí para cuidarlo como se merece.
          </p>

          {/* Botones de contacto */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <a 
              href="tel:9717146336"
              className="group relative inline-flex items-center gap-3 bg-white text-primary-600 font-bold py-5 px-10 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl overflow-hidden w-full sm:w-auto justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Phone className="w-7 h-7 relative z-10 group-hover:animate-bounce" />
              <span className="relative z-10 text-lg">Llamar Ahora</span>
            </a>
            
            <a 
              href="https://wa.me/529717146336?text=Hola,%20me%20gustaría%20agendar%20una%20consulta%20para%20mi%20mascota"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 bg-green-500 text-white font-bold py-5 px-10 rounded-full hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-2xl overflow-hidden w-full sm:w-auto justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <MessageCircle className="w-7 h-7 relative z-10 group-hover:animate-bounce" />
              <span className="relative z-10 text-lg">WhatsApp</span>
            </a>
          </div>

          {/* Información de contacto destacada */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8 animate-fade-in border border-white/20" style={{ animationDelay: '0.6s' }}>
            <div className="grid md:grid-cols-3 gap-6 text-white">
              
              <div className="flex flex-col items-center gap-3 p-4">
                <Phone className="w-8 h-8" />
                <div>
                  <p className="text-white/80 text-sm mb-1">Teléfono</p>
                  <a href="tel:9717146336" className="text-2xl font-bold hover:text-white/90 transition-colors">
                    971 714 6336
                  </a>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 p-4 border-x border-white/20">
                <Calendar className="w-8 h-8" />
                <div>
                  <p className="text-white/80 text-sm mb-1">Horario</p>
                  <p className="text-xl font-bold">Lun - Dom</p>
                  <p className="text-sm text-white/80">Hasta 7:30 PM</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 p-4">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <div>
                  <p className="text-white/80 text-sm mb-1">Estado</p>
                  <p className="text-xl font-bold text-green-300">Abierto Ahora</p>
                </div>
              </div>

            </div>
          </div>

          {/* Mensaje adicional */}
          <div className="flex items-center justify-center gap-2 text-white/80 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <Heart className="w-5 h-5 text-red-400 animate-pulse" />
            <p className="text-lg">
              Más de <span className="font-bold text-white">1000 mascotas</span> confían en nosotros
            </p>
          </div>

        </div>
      </div>

      {/* Onda decorativa inferior */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-white">
        <svg 
          className="absolute bottom-0 w-full h-16" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path 
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z" 
            fill="currentColor"
            className="text-primary-800"
          />
        </svg>
      </div>
    </section>
  );
};

export default CTA;

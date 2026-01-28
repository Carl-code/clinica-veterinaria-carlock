import React from 'react';
import { Phone, Calendar, Heart, Stethoscope, Award } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCall = () => {
    window.location.href = 'tel:9717146336';
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-100">
      {/* Patrón de fondo */}
      <div className="absolute inset-0 bg-pattern opacity-40"></div>
      
      {/* Elementos decorativos flotantes */}
      <div className="absolute top-20 left-10 animate-float">
        <Heart className="w-16 h-16 text-primary-300 opacity-30" />
      </div>
      <div className="absolute bottom-32 right-20 animate-float" style={{ animationDelay: '1s' }}>
        <Stethoscope className="w-20 h-20 text-primary-300 opacity-30" />
      </div>
      <div className="absolute top-1/3 right-10 animate-pulse-slow">
        <Award className="w-12 h-12 text-accent-400 opacity-40" />
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* Badge de calificación */}
          <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg mb-8 animate-slide-up">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-xl">⭐</span>
              ))}
            </div>
            <span className="text-gray-700 font-semibold">4.7/5 - 144 reseñas</span>
          </div>

          {/* Título principal */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in">
            Cuidamos la salud de tu{' '}
            <span className="text-gradient inline-block animate-pulse-slow">
              mascota
            </span>
            {' '}como si fuera nuestra
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <span className="font-semibold text-primary-700">Dr. Oscar Carlock</span> y su equipo te ofrecen 
            atención veterinaria profesional, ética y con todo el amor que tu compañero merece
          </p>

          {/* Características destacadas */}
          <div className="flex flex-wrap justify-center gap-6 mb-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-5 py-3 rounded-full shadow-md">
              <Stethoscope className="w-5 h-5 text-primary-600" />
              <span className="text-gray-700 font-medium">Atención Profesional</span>
            </div>
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-5 py-3 rounded-full shadow-md">
              <Heart className="w-5 h-5 text-red-500" />
              <span className="text-gray-700 font-medium">Trato Amoroso</span>
            </div>
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-5 py-3 rounded-full shadow-md">
              <Calendar className="w-5 h-5 text-primary-600" />
              <span className="text-gray-700 font-medium">Lun-Dom hasta 7:30 PM</span>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in" style={{ animationDelay: '0.6s' }}>
            <button 
              onClick={handleCall}
              className="btn-primary flex items-center gap-3 text-lg group"
            >
              <Phone className="w-6 h-6 group-hover:animate-bounce" />
              Llamar Ahora
            </button>
            <button 
              onClick={scrollToContact}
              className="btn-secondary flex items-center gap-3 text-lg group"
            >
              <Calendar className="w-6 h-6 group-hover:animate-bounce" />
              Agendar Visita
            </button>
          </div>

          {/* Información de contacto rápido */}
          <div className="mt-12 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <p className="text-gray-600 mb-2 text-lg">📞 Llámanos al:</p>
            <a 
              href="tel:9717146336" 
              className="text-3xl md:text-4xl font-bold text-primary-600 hover:text-primary-700 transition-colors"
            >
              971 714 6336
            </a>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-primary-600 rounded-full flex justify-center">
          <div className="w-2 h-3 bg-primary-600 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

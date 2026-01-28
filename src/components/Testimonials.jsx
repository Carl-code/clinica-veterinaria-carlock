import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ramiro Fermín",
      rating: 5,
      text: "Buena atención y sí me dio confianza para regresar",
      image: "RF"
    },
    {
      name: "Saul Moedano",
      rating: 5,
      text: "Excelente servicio y buen trato con los animales",
      image: "SM"
    },
    {
      name: "Ady Lupita Ordaz",
      rating: 5,
      text: "Excelente calidad en el servicio y un trato excelente a las mascotas",
      image: "AL"
    }
  ];

  return (
    <section id="testimonios" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-100 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-100 rounded-full filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Encabezado de sección */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4 animate-fade-in">
              Testimonios
            </span>
            <h2 className="section-title animate-slide-up">
              Lo que dicen nuestros{' '}
              <span className="text-gradient">clientes</span>
            </h2>
            <p className="section-subtitle mt-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              La confianza de nuestros clientes es nuestro mayor orgullo
            </p>

            {/* Calificación general */}
            <div className="mt-8 inline-flex items-center gap-4 bg-gradient-to-r from-primary-50 to-accent-50 px-8 py-4 rounded-full shadow-lg animate-scale-in" style={{ animationDelay: '0.4s' }}>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-7 h-7 fill-current" />
                ))}
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-gray-800">4.7/5</div>
                <div className="text-sm text-gray-600">144 reseñas</div>
              </div>
            </div>
          </div>

          {/* Grid de testimonios */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="card p-8 relative animate-slide-up hover:shadow-2xl transition-all duration-300"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Icono de comillas */}
                <div className="absolute top-6 right-6 text-primary-200 opacity-50">
                  <Quote className="w-12 h-12" />
                </div>

                {/* Avatar con iniciales */}
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-lg">{testimonial.name}</h4>
                    <div className="flex text-yellow-400">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Texto del testimonio */}
                <p className="text-gray-700 leading-relaxed text-lg italic relative z-10">
                  "{testimonial.text}"
                </p>

                {/* Línea decorativa inferior */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-transparent"></div>
              </div>
            ))}
          </div>

          {/* Estadísticas adicionales */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-primary-600 mb-2">144+</div>
              <div className="text-gray-600 font-medium">Reseñas</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-green-600 mb-2">95%</div>
              <div className="text-gray-600 font-medium">Satisfacción</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-2">1000+</div>
              <div className="text-gray-600 font-medium">Mascotas Atendidas</div>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-amber-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl font-bold text-amber-600 mb-2">7/7</div>
              <div className="text-gray-600 font-medium">Días Disponibles</div>
            </div>
          </div>

          {/* Call to action - Deja tu reseña */}
          <div className="mt-16 text-center bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-10 shadow-2xl animate-scale-in" style={{ animationDelay: '0.8s' }}>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              ¿Ya visitaste nuestra clínica?
            </h3>
            <p className="text-white/90 mb-6 text-lg">
              Comparte tu experiencia y ayuda a otros dueños de mascotas
            </p>
            <a 
              href="https://www.google.com/search?q=Dr.+Vet.+Cl%C3%ADnica+Veterinaria+OSCAR+CARLOCK"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold py-4 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Star className="w-6 h-6" />
              Dejar una Reseña
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;

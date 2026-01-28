import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

const Location = () => {
  const horarios = [
    { dia: "Lunes", horario: "Abierto - Cierra 7:30 PM" },
    { dia: "Martes", horario: "Abierto - Cierra 7:30 PM" },
    { dia: "Miércoles", horario: "Abierto - Cierra 7:30 PM" },
    { dia: "Jueves", horario: "Abierto - Cierra 7:30 PM" },
    { dia: "Viernes", horario: "Abierto - Cierra 7:30 PM" },
    { dia: "Sábado", horario: "Abierto - Cierra 7:30 PM" },
    { dia: "Domingo", horario: "Abierto - Cierra 7:30 PM" }
  ];

  return (
    <section id="ubicacion" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-100 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent-100 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1.5s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Encabezado de sección */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4 animate-fade-in">
              Visítanos
            </span>
            <h2 className="section-title animate-slide-up">
              Ubicación y{' '}
              <span className="text-gradient">Horarios</span>
            </h2>
            <p className="section-subtitle mt-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              Estamos listos para atenderte de lunes a domingo
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            
            {/* Columna izquierda - Información */}
            <div className="space-y-8 animate-slide-in-left">
              
              {/* Dirección */}
              <div className="card p-8 group hover:shadow-2xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Dirección</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Avila Camacho 13-Local 11<br />
                      Cantarranas<br />
                      70680 Salina Cruz, Oax.
                    </p>
                    <a 
                      href="https://www.google.com/maps/dir//Dr.+Vet.+Cl%C3%ADnica+Veterinaria+OSCAR+CARLOCK,+Avila+Camacho+13-Local+11,+Cantarranas,+70680+Salina+Cruz,+Oax./@16.1690533,-95.2089175,17z"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-primary-600 hover:text-primary-700 font-semibold group/link"
                    >
                      <Navigation className="w-5 h-5 group-hover/link:translate-x-1 transition-transform" />
                      Cómo llegar
                    </a>
                  </div>
                </div>
              </div>

              {/* Teléfono */}
              <div className="card p-8 group hover:shadow-2xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                    <Phone className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Teléfono</h3>
                    <a 
                      href="tel:9717146336"
                      className="text-2xl font-bold text-primary-600 hover:text-primary-700 transition-colors"
                    >
                      971 714 6336
                    </a>
                    <p className="text-gray-600 mt-2">
                      Llámanos para agendar tu cita o consultar urgencias
                    </p>
                  </div>
                </div>
              </div>

              {/* Horarios */}
              <div className="card p-8 group hover:shadow-2xl transition-all duration-300">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">Horarios</h3>
                    <p className="text-gray-600">Abierto toda la semana</p>
                  </div>
                </div>
                
                <div className="space-y-3 pl-[72px]">
                  {horarios.map((item, index) => (
                    <div 
                      key={index}
                      className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
                    >
                      <span className="font-medium text-gray-700">{item.dia}</span>
                      <span className="text-primary-600 font-semibold">{item.horario}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-green-600">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="font-semibold">Abierto ahora</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Columna derecha - Mapa */}
            <div className="animate-slide-in-right">
              <div className="card p-4 h-full min-h-[600px] overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  {/* Google Maps iframe */}
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3831.4166738776!2d-95.2089175!3d16.1690533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ed5fef3b1a55db%3A0x7d8e7b0c8f3a5d1c!2sDr.%20Vet.%20Cl%C3%ADnica%20Veterinaria%20OSCAR%20CARLOCK!5e0!3m2!1ses!2smx!4v1234567890123"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-xl"
                    title="Ubicación de la clínica"
                  ></iframe>
                  
                  {/* Overlay decorativo al hacer hover */}
                  <div className="absolute inset-0 bg-primary-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              </div>
            </div>

          </div>

          {/* Call to action adicional */}
          <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <a 
                href="tel:9717146336"
                className="btn-primary inline-flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Llamar para Ubicación
              </a>
              <a 
                href="https://www.google.com/maps/dir//Dr.+Vet.+Cl%C3%ADnica+Veterinaria+OSCAR+CARLOCK,+Avila+Camacho+13-Local+11,+Cantarranas,+70680+Salina+Cruz,+Oax./@16.1690533,-95.2089175,17z"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <Navigation className="w-5 h-5" />
                Abrir en Google Maps
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Location;

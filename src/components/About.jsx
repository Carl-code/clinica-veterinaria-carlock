import React from 'react';
import { Heart, Award, Users, ShieldCheck } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Experiencia Comprobada",
      description: "Años de experiencia cuidando la salud de las mascotas en Salina Cruz"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Amor por los Animales",
      description: "Tratamos a cada mascota con el cariño y respeto que merece"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Atención Personalizada",
      description: "Cada mascota es única y recibe cuidados adaptados a sus necesidades"
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Ética Profesional",
      description: "Compromiso con las mejores prácticas veterinarias"
    }
  ];

  return (
    <section id="sobre-nosotros" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100 rounded-full filter blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-100 rounded-full filter blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Encabezado de sección */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4 animate-fade-in">
              Conócenos
            </span>
            <h2 className="section-title animate-slide-up">
              Dr. Vet. Clínica Veterinaria{' '}
              <span className="text-gradient">Oscar Carlock</span>
            </h2>
            <p className="section-subtitle mt-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              En Salina Cruz, Oaxaca
            </p>
          </div>

          {/* Contenido principal */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            
            {/* Imagen/Placeholder */}
            <div className="relative animate-slide-in-left">
              <div className="aspect-square bg-gradient-to-br from-primary-400 to-primary-600 rounded-3xl shadow-2xl overflow-hidden relative group">
                {/* Placeholder con gradiente y patrón */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-8">
                    <Heart className="w-24 h-24 mx-auto mb-4 animate-pulse" />
                    <p className="text-2xl font-bold">Tu mascota</p>
                    <p className="text-xl">en buenas manos</p>
                  </div>
                </div>
                {/* Efecto de overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              {/* Elemento decorativo */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-400 rounded-full opacity-20 animate-pulse"></div>
            </div>

            {/* Texto descriptivo */}
            <div className="space-y-6 animate-slide-in-right">
              <div className="prose prose-lg">
                <p className="text-gray-700 leading-relaxed text-lg">
                  En la <span className="font-semibold text-primary-700">Clínica Veterinaria Dr. Oscar Carlock</span>, 
                  nos dedicamos con pasión al cuidado integral de la salud de tu mascota.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Con años de experiencia en medicina veterinaria, el Dr. Oscar Carlock y su equipo 
                  combinan <span className="font-semibold text-primary-700">profesionalismo, ética y amor genuino</span> por 
                  los animales para brindarte el mejor servicio en Salina Cruz.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Entendemos que tu mascota es parte de tu familia, por eso nos comprometemos a tratarla 
                  con el <span className="font-semibold text-primary-700">respeto, cariño y atención especializada</span> que 
                  merece en cada visita.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <span className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                  🏥 Hospital Veterinario
                </span>
                <span className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                  🩺 Atención Especializada
                </span>
                <span className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                  ❤️ Trato Humanizado
                </span>
              </div>
            </div>
          </div>

          {/* Grid de características */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="card p-6 text-center group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl mb-4 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 group-hover:scale-110">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

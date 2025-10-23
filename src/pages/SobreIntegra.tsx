import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Target, Users2, Lightbulb, ChevronRight } from 'lucide-react';
import teamImage from '@/assets/team-image.jpg';

const SobreIntegra = () => {
  const milestones = [
    { year: '1986', event: 'Fundación de Integra Tecnología en Aragón' },
    { year: '1995', event: 'Expansión nacional y apertura de nuevas sedes' },
    { year: '2005', event: 'Liderazgo en transformación digital' },
    { year: '2015', event: 'Certificaciones internacionales y alianzas estratégicas' },
    { year: '2020', event: 'Innovación en cloud y ciberseguridad' },
    { year: '2024', event: 'Más de 35 años de excelencia tecnológica' },
  ];

  const partnerships = [
    'Microsoft Gold Partner',
    'AWS Advanced Partner',
    'Google Cloud Partner',
    'SAP Partner',
    'Oracle Partner',
    'Salesforce Partner',
  ];

  const values = [
    {
      icon: Target,
      title: 'Propósito',
      description: 'Escuchar para crear progreso, integrando tecnología y conocimiento de forma sostenible.',
    },
    {
      icon: Lightbulb,
      title: 'Innovación',
      description: 'Anticipamos el futuro con soluciones tecnológicas de vanguardia y pensamiento disruptivo.',
    },
    {
      icon: Users2,
      title: 'Personas',
      description: 'Nuestro equipo es nuestro mayor activo. Cultivamos talento y fomentamos la colaboración.',
    },
    {
      icon: Award,
      title: 'Excelencia',
      description: 'Compromiso con la calidad y mejora continua en cada proyecto que emprendemos.',
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Sobre Integra
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Somos una consultora tecnológica con diferentes divisiones y marcas, dedicada a proyectos innovadores y transformación digital. Con presencia nacional, alianzas estratégicas y certificaciones internacionales, nuestra cultura se centra en la anticipación e innovación continua.
            </p>
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Nuestro propósito
              </h2>
              <div className="bg-primary-lighter border-l-4 border-primary p-6 rounded-r-lg mb-6">
                <p className="text-xl text-primary font-medium italic">
                  "Escuchar para crear progreso, integrando tecnología y conocimiento"
                </p>
              </div>
              <p className="text-lg text-muted-foreground mb-4">
                Desde 1986, hemos estado a la vanguardia de la innovación tecnológica, ayudando a empresas de todos los sectores a transformarse digitalmente y alcanzar sus objetivos estratégicos.
              </p>
              <p className="text-lg text-muted-foreground">
                Nuestra misión es clara: integrar tecnología de última generación con un profundo conocimiento del negocio para crear soluciones que generen valor real y sostenible.
              </p>
            </div>
            <div>
              <img 
                src={teamImage} 
                alt="Equipo Integra Tecnología" 
                className="rounded-lg shadow-card-hover w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nuestros valores
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Los principios que guían cada decisión y proyecto en Integra Tecnología
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-border hover:shadow-card-hover transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary-lighter rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nuestra historia (desde 1986)
            </h2>
            <p className="text-xl text-muted-foreground">
              Más de tres décadas de innovación y excelencia tecnológica
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6 items-start group">
                  <div className="flex-shrink-0">
                    <div className="bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="flex-1 pt-3">
                    <Card className="border-border group-hover:shadow-card-hover transition-shadow">
                      <CardContent className="p-6">
                        <p className="text-lg text-foreground">
                          {milestone.event}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Alianzas y certificaciones
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Colaboramos con los líderes tecnológicos mundiales para ofrecer las mejores soluciones
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {partnerships.map((partner, index) => (
              <Card key={index} className="border-border hover:shadow-card-hover transition-shadow">
                <CardContent className="p-6 flex items-center justify-center min-h-[120px]">
                  <p className="text-sm font-semibold text-center text-muted-foreground group-hover:text-primary transition-colors">
                    {partner}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team & Culture */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Equipo y cultura
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              En Integra Tecnología, creemos que las personas son el corazón de la innovación. Nuestro equipo multidisciplinar combina experiencia técnica con pasión por resolver desafíos complejos.
            </p>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Fomentamos una cultura de aprendizaje continuo, colaboración y respeto mutuo, donde cada miembro tiene la oportunidad de crecer profesionalmente y contribuir al éxito colectivo.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-primary-lighter rounded-lg p-6 min-w-[200px]">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <p className="text-muted-foreground">Profesionales</p>
              </div>
              <div className="bg-primary-lighter rounded-lg p-6 min-w-[200px]">
                <div className="text-4xl font-bold text-primary mb-2">6</div>
                <p className="text-muted-foreground">Oficinas en España</p>
              </div>
              <div className="bg-primary-lighter rounded-lg p-6 min-w-[200px]">
                <div className="text-4xl font-bold text-primary mb-2">1000+</div>
                <p className="text-muted-foreground">Proyectos realizados</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Quieres formar parte de nuestro equipo?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Descubre las oportunidades de carrera en Integra Tecnología
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent-hover text-lg px-8">
              <Link to="/ofertas">
                Ver ofertas de trabajo
                <ChevronRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary text-lg px-8">
              <Link to="/contacto">Conversemos</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SobreIntegra;

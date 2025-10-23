import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Cloud, 
  Database, 
  Shield, 
  Zap, 
  Users, 
  TrendingUp,
  MessageCircle,
  ChevronRight,
  CheckCircle
} from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

const Home = () => {
  const solutions = [
    {
      icon: Cloud,
      title: 'Transformación Digital',
      description: 'Modernizamos tu negocio con soluciones cloud y arquitecturas escalables.',
    },
    {
      icon: Database,
      title: 'Gestión de Datos',
      description: 'Implementamos estrategias de datos inteligentes para decisiones informadas.',
    },
    {
      icon: Shield,
      title: 'Ciberseguridad',
      description: 'Protegemos tu infraestructura con las mejores prácticas de seguridad.',
    },
    {
      icon: Zap,
      title: 'Automatización',
      description: 'Optimizamos procesos mediante automatización inteligente y RPA.',
    },
    {
      icon: Users,
      title: 'Consultoría Estratégica',
      description: 'Acompañamos tu visión con experiencia y conocimiento del sector.',
    },
    {
      icon: TrendingUp,
      title: 'Innovación Continua',
      description: 'Desarrollamos soluciones innovadoras para mantener tu competitividad.',
    },
  ];

  const trustedCompanies = [
    'Telefónica', 'Endesa', 'Correos', 'Mapfre', 'Santander', 'BBVA'
  ];

  const testimonials = [
    {
      quote: "Integra Tecnología transformó nuestra infraestructura digital, permitiéndonos escalar con confianza.",
      author: "Director de TI, Empresa Fortune 500",
    },
    {
      quote: "Su equipo entendió nuestras necesidades y nos guió en cada paso de la transformación.",
      author: "CEO, Startup Tecnológica",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Integra Tecnología - Estrategia y tecnología" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/70" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 pt-20">
          <div className="max-w-3xl text-white">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Estrategia y tecnología para anticipar el mañana
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 font-light">
              Escuchamos para crear progreso, integrando tecnología y conocimiento
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button asChild size="lg" className="bg-accent hover:bg-accent-hover text-lg px-8">
                <Link to="/contacto">
                  Habla con nosotros
                  <ChevronRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary text-lg px-8">
                <Link to="/ofertas">Ver ofertas</Link>
              </Button>
            </div>

            {/* Chatbot CTA */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-6 inline-block">
              <div className="flex items-center gap-3 mb-3">
                <MessageCircle className="text-accent" size={24} />
                <span className="font-semibold text-lg">¿Necesitas ayuda ahora?</span>
              </div>
              <p className="text-white/90 mb-3 text-sm">
                Nuestro asistente virtual está listo para responder tus preguntas
              </p>
              <Button variant="outline" className="bg-white text-primary hover:bg-white/90">
                Inicia chat
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Áreas y soluciones
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Integramos tecnología de vanguardia con estrategia de negocio para impulsar tu transformación digital
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((solution, index) => (
              <Card key={index} className="group hover:shadow-card-hover transition-all duration-300 border-border">
                <CardContent className="p-6">
                  <div className="bg-primary-lighter rounded-lg w-14 h-14 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <solution.icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {solution.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Companies */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Confían en nosotros
            </h2>
            <p className="text-muted-foreground">
              Más de 35 años trabajando con las principales empresas españolas
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {trustedCompanies.map((company, index) => (
              <div key={index} className="text-2xl font-semibold text-muted-foreground/60 hover:text-primary transition-colors">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Lo que dicen nuestros clientes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-border shadow-card">
                <CardContent className="p-8">
                  <CheckCircle className="text-accent mb-4" size={32} />
                  <blockquote className="text-lg text-foreground mb-4 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  <p className="text-muted-foreground font-medium">
                    — {testimonial.author}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo para transformar tu negocio?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Conversemos sobre cómo podemos ayudarte a alcanzar tus objetivos tecnológicos
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent-hover text-lg px-8">
            <Link to="/contacto">
              Habla con nuestro equipo
              <ChevronRight className="ml-2" size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;

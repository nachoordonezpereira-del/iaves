import ContactForm from '@/components/ContactForm';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contacto = () => {
  const offices = [
    { city: 'Zaragoza', address: 'Calle Principal, 123', phone: '+34 976 XXX XXX', email: 'zaragoza@integratecnologia.es' },
    { city: 'Madrid', address: 'Paseo de la Castellana, 45', phone: '+34 91 XXX XXXX', email: 'madrid@integratecnologia.es' },
    { city: 'Barcelona', address: 'Av. Diagonal, 678', phone: '+34 93 XXX XXXX', email: 'barcelona@integratecnologia.es' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12">
      {/* Hero */}
      <section className="bg-gradient-hero text-white py-16 mb-12">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Contacto
          </h1>
          <p className="text-xl md:text-2xl text-white/90">
            Estamos aquí para ayudarte. Conversemos sobre tu proyecto
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Envíanos un mensaje
            </h2>
            <Card className="border-border shadow-card">
              <CardContent className="p-6">
                <ContactForm />
              </CardContent>
            </Card>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Nuestras oficinas
            </h2>
            
            <div className="space-y-6">
              {offices.map((office, index) => (
                <Card key={index} className="border-border shadow-card hover:shadow-card-hover transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-4">
                      {office.city}
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 text-muted-foreground">
                        <MapPin size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                        <span>{office.address}</span>
                      </div>
                      <div className="flex items-start gap-3 text-muted-foreground">
                        <Phone size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                        <a href={`tel:${office.phone}`} className="hover:text-primary transition-colors">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-start gap-3 text-muted-foreground">
                        <Mail size={18} className="mt-0.5 flex-shrink-0 text-primary" />
                        <a href={`mailto:${office.email}`} className="hover:text-primary transition-colors">
                          {office.email}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="mt-6 border-border bg-primary-lighter">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-primary mb-2">
                  Horario de atención
                </h3>
                <p className="text-muted-foreground">
                  Lunes a Viernes: 9:00 - 18:00<br />
                  Fines de semana: Cerrado
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacto;

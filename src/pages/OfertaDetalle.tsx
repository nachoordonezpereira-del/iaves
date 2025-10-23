import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Briefcase, Code, Calendar, DollarSign, ChevronLeft, Upload, Loader2 } from 'lucide-react';
import { jobs } from '@/data/jobs';
import { useToast } from '@/hooks/use-toast';

const OfertaDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    coverLetter: '',
  });

  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Oferta no encontrada</h1>
          <Button asChild>
            <Link to="/ofertas">Ver todas las ofertas</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "¡Solicitud enviada!",
        description: "Hemos recibido tu candidatura. Te contactaremos pronto.",
      });

      navigate('/ofertas');
    } catch (error) {
      toast({
        title: "Error",
        description: "Hubo un problema al enviar tu solicitud. Por favor, inténtalo de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link to="/ofertas">
            <ChevronLeft className="mr-2" size={16} />
            Volver a ofertas
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {job.title}
            </h1>

            <div className="flex flex-wrap gap-4 mb-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin size={18} />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase size={18} />
                <span>{job.type}</span>
              </div>
              <div className="flex items-center gap-2">
                <Code size={18} />
                <span>{job.category}</span>
              </div>
              {job.salary && (
                <div className="flex items-center gap-2">
                  <DollarSign size={18} />
                  <span>{job.salary}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>Publicado: {new Date(job.postedDate).toLocaleDateString('es-ES')}</span>
              </div>
            </div>

            <Card className="mb-8 border-border">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Descripción</h2>
                <p className="text-foreground leading-relaxed">
                  {job.description}
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 border-border">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Tecnologías</h2>
                <div className="flex flex-wrap gap-2">
                  {job.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-primary-lighter text-primary font-medium px-4 py-2 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 border-border">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Responsabilidades</h2>
                <ul className="space-y-2">
                  {job.responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start gap-3 text-foreground">
                      <span className="text-accent font-bold mt-1">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8 border-border">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Requisitos</h2>
                <ul className="space-y-2">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3 text-foreground">
                      <span className="text-accent font-bold mt-1">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4">Beneficios</h2>
                <ul className="space-y-2">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 text-foreground">
                      <span className="text-accent font-bold mt-1">•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Application Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="border-border shadow-card-hover">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Aplicar a esta oferta
                  </h2>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Nombre completo *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Tu nombre"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="tu@email.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+34 XXX XXX XXX"
                      />
                    </div>

                    <div>
                      <Label htmlFor="linkedin">LinkedIn (opcional)</Label>
                      <Input
                        id="linkedin"
                        name="linkedin"
                        type="url"
                        value={formData.linkedin}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/tu-perfil"
                      />
                    </div>

                    <div>
                      <Label htmlFor="coverLetter">Carta de presentación</Label>
                      <Textarea
                        id="coverLetter"
                        name="coverLetter"
                        value={formData.coverLetter}
                        onChange={handleChange}
                        className="min-h-[100px] resize-none"
                        placeholder="Cuéntanos por qué eres el candidato ideal..."
                      />
                    </div>

                    <div>
                      <Label htmlFor="cv">CV / Currículum *</Label>
                      <div className="mt-2 flex items-center justify-center w-full">
                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-8 h-8 mb-2 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">
                              <span className="font-semibold">Click para subir</span> o arrastra
                            </p>
                            <p className="text-xs text-muted-foreground">PDF, DOC o DOCX (máx. 5MB)</p>
                          </div>
                          <input id="cv" type="file" className="hidden" accept=".pdf,.doc,.docx" />
                        </label>
                      </div>
                    </div>

                    <Button type="submit" className="w-full bg-accent hover:bg-accent-hover" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        'Enviar solicitud'
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      Al enviar tu solicitud, aceptas nuestra{' '}
                      <Link to="/privacidad" className="text-primary hover:underline">
                        política de privacidad
                      </Link>
                    </p>
                  </form>

                  <div className="mt-6 pt-6 border-t border-border">
                    <Button variant="outline" className="w-full" onClick={() => {
                      // Open chatbot
                    }}>
                      Inicia chat con nosotros
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfertaDetalle;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Briefcase, Code, ChevronRight } from 'lucide-react';
import { jobs, locations, categories, types, Job } from '@/data/jobs';

const Ofertas = () => {
  const [selectedLocation, setSelectedLocation] = useState('Todas');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [selectedType, setSelectedType] = useState('Todos');

  const filteredJobs = jobs.filter((job: Job) => {
    const locationMatch = selectedLocation === 'Todas' || job.location === selectedLocation;
    const categoryMatch = selectedCategory === 'Todas' || job.category === selectedCategory;
    const typeMatch = selectedType === 'Todos' || job.type === selectedType;
    return locationMatch && categoryMatch && typeMatch;
  });

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Ofertas de trabajo
          </h1>
          <p className="text-xl md:text-2xl text-white/90">
            Únete a nuestro equipo y construye el futuro de la tecnología
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-secondary border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Ubicación
              </label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona ubicación" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Categoría
              </label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona categoría" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Tipo de contrato
              </label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona tipo" />
                </SelectTrigger>
                <SelectContent>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Mostrando {filteredJobs.length} {filteredJobs.length === 1 ? 'oferta' : 'ofertas'}
          </div>
        </div>
      </section>

      {/* Jobs List Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {filteredJobs.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-4">
                No se encontraron ofertas con los filtros seleccionados
              </p>
              <Button
                onClick={() => {
                  setSelectedLocation('Todas');
                  setSelectedCategory('Todas');
                  setSelectedType('Todos');
                }}
                variant="outline"
              >
                Limpiar filtros
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 max-w-5xl mx-auto">
              {filteredJobs.map((job) => (
                <Card key={job.id} className="border-border hover:shadow-card-hover transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                          {job.title}
                        </h3>

                        <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin size={16} />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Briefcase size={16} />
                            <span>{job.type}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Code size={16} />
                            <span>{job.category}</span>
                          </div>
                        </div>

                        <p className="text-foreground mb-4">
                          {job.summary}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {job.technologies.slice(0, 5).map((tech, index) => (
                            <span
                              key={index}
                              className="bg-primary-lighter text-primary text-xs font-medium px-3 py-1 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex-shrink-0">
                        <Button asChild className="bg-accent hover:bg-accent-hover w-full md:w-auto">
                          <Link to={`/ofertas/${job.id}`}>
                            Ver detalle
                            <ChevronRight className="ml-2" size={16} />
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-subtle">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Envíanos tu CV y te contactaremos cuando tengamos una oportunidad que se ajuste a tu perfil
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary-light">
            <Link to="/contacto">Enviar CV espontáneo</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Ofertas;

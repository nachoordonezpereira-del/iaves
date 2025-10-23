const Privacidad = () => {
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
          Política de Privacidad
        </h1>
        
        <div className="prose prose-lg max-w-none space-y-6 text-foreground">
          <p className="text-muted-foreground">
            Última actualización: {new Date().toLocaleDateString('es-ES')}
          </p>

          <section>
            <h2 className="text-2xl font-bold mb-4">1. Información que recopilamos</h2>
            <p className="text-muted-foreground leading-relaxed">
              En Integra Tecnología recopilamos información personal que nos proporcionas directamente cuando utilizas nuestros servicios, como nombre, email, empresa y mensajes de contacto.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Uso de la información</h2>
            <p className="text-muted-foreground leading-relaxed">
              Utilizamos la información recopilada para responder a tus consultas, mejorar nuestros servicios, y enviarte información relevante sobre nuestras soluciones tecnológicas.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Protección de datos</h2>
            <p className="text-muted-foreground leading-relaxed">
              Implementamos medidas de seguridad técnicas y organizativas para proteger tu información personal contra acceso no autorizado, pérdida o alteración.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Tus derechos</h2>
            <p className="text-muted-foreground leading-relaxed">
              Tienes derecho a acceder, rectificar, suprimir y portar tus datos personales. Para ejercer estos derechos, contacta con nosotros en info@integratecnologia.es
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Cookies</h2>
            <p className="text-muted-foreground leading-relaxed">
              Utilizamos cookies para mejorar tu experiencia en nuestro sitio web. Puedes gestionar tus preferencias de cookies en cualquier momento.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Contacto</h2>
            <p className="text-muted-foreground leading-relaxed">
              Si tienes preguntas sobre esta política de privacidad, contacta con nosotros en info@integratecnologia.es
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacidad;

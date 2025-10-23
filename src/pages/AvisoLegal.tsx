const AvisoLegal = () => {
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
          Aviso Legal
        </h1>
        
        <div className="prose prose-lg max-w-none space-y-6 text-foreground">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Datos identificativos</h2>
            <p className="text-muted-foreground leading-relaxed">
              En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico, se informa de los siguientes datos:
            </p>
            <ul className="list-none space-y-2 text-muted-foreground mt-4">
              <li><strong>Denominación social:</strong> Integra Tecnología S.L.</li>
              <li><strong>Domicilio social:</strong> Zaragoza, España</li>
              <li><strong>CIF:</strong> B-XXXXXXXX</li>
              <li><strong>Email:</strong> info@integratecnologia.es</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Objeto</h2>
            <p className="text-muted-foreground leading-relaxed">
              El presente aviso legal regula el uso del sitio web www.integratecnologia.es, del que es titular Integra Tecnología S.L.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Condiciones de uso</h2>
            <p className="text-muted-foreground leading-relaxed">
              El acceso y uso de este sitio web implica la aceptación de las presentes condiciones. El usuario se compromete a hacer un uso adecuado de los contenidos y servicios ofrecidos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Propiedad intelectual</h2>
            <p className="text-muted-foreground leading-relaxed">
              Todos los contenidos del sitio web, incluyendo textos, imágenes, diseños y código fuente, son propiedad de Integra Tecnología o de terceros que han autorizado su uso.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Responsabilidad</h2>
            <p className="text-muted-foreground leading-relaxed">
              Integra Tecnología no se hace responsable de los daños y perjuicios que pudieran derivarse del uso incorrecto de los servicios del sitio web por parte de los usuarios.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Legislación aplicable</h2>
            <p className="text-muted-foreground leading-relaxed">
              Las presentes condiciones se rigen por la legislación española. Para cualquier controversia será competente la jurisdicción de los tribunales de Zaragoza.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AvisoLegal;

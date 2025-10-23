const Cookies = () => {
  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
          Política de Cookies
        </h1>
        
        <div className="prose prose-lg max-w-none space-y-6 text-foreground">
          <p className="text-muted-foreground">
            Última actualización: {new Date().toLocaleDateString('es-ES')}
          </p>

          <section>
            <h2 className="text-2xl font-bold mb-4">¿Qué son las cookies?</h2>
            <p className="text-muted-foreground leading-relaxed">
              Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas nuestro sitio web. Nos ayudan a mejorar tu experiencia y entender cómo utilizas nuestra web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Tipos de cookies que utilizamos</h2>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>Cookies esenciales:</strong> Necesarias para el funcionamiento básico del sitio</li>
              <li><strong>Cookies analíticas:</strong> Nos ayudan a entender cómo los visitantes interactúan con el sitio</li>
              <li><strong>Cookies de funcionalidad:</strong> Permiten recordar tus preferencias</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Cómo gestionar las cookies</h2>
            <p className="text-muted-foreground leading-relaxed">
              Puedes configurar tu navegador para rechazar cookies o eliminar las existentes. Ten en cuenta que esto puede afectar la funcionalidad del sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Más información</h2>
            <p className="text-muted-foreground leading-relaxed">
              Para más información sobre nuestras prácticas de cookies, contacta con info@integratecnologia.es
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Cookies;

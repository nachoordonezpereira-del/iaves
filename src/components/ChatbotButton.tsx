import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ChatbotButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-accent hover:bg-accent-hover shadow-lg transition-transform hover:scale-110"
        aria-label="Abrir chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </Button>

      {/* Chatbot Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-80 md:w-96 h-[500px] bg-card border border-border rounded-lg shadow-2xl flex flex-col">
          {/* Header */}
          <div className="bg-primary text-primary-foreground px-4 py-3 rounded-t-lg">
            <h3 className="font-semibold">Asistente Integra</h3>
            <p className="text-xs opacity-90">Estamos aquí para ayudarte</p>
          </div>

          {/* Chat Content - Placeholder for chatbot integration */}
          <div className="flex-1 p-4 overflow-y-auto bg-muted/20">
            <div className="flex flex-col gap-3">
              <div className="bg-primary/10 text-primary p-3 rounded-lg max-w-[80%]">
                <p className="text-sm">
                  ¡Hola! Soy el asistente virtual de Integra Tecnología. ¿En qué puedo ayudarte hoy?
                </p>
              </div>
              <div className="text-xs text-muted-foreground text-center my-2">
                {/* <!-- CHATBOT_SNIPPET --> */}
                {/* Placeholder for chatbot integration (Crisp, Tidio, or custom solution) */}
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-3 py-2 text-sm border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                disabled
              />
              <Button className="bg-primary hover:bg-primary-light" size="sm" disabled>
                Enviar
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              Integra pronto tu solución de chatbot aquí
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotButton;

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: 1,
    question: '¿Cuál es el monto o volumen mínimo para compras mayoristas?',
    answer:
      'Para acceder a precios mayoristas y descuentos por volumen, el pedido mínimo sugerido es de S/ 300 o a partir de una caja/fardo por producto según la categoría. Para compras menores, aplican los precios unitarios de lista.',
  },
  {
    id: 2,
    question: '¿Realizan envíos a provincias y cuál es el tiempo de despacho?',
    answer:
      'Sí, realizamos despachos diarios a todas las provincias del Perú a través de las principales agencias de transporte (Marvisur, Shalom, Flores, Cruz del Sur, etc.). El tiempo de entrega en agencia es de 24 a 48 horas hábiles tras la confirmación del pago.',
  },
  {
    id: 3,
    question: '¿Los productos cuentan con garantía oficial de fábrica?',
    answer:
      'Absolutamente todos nuestros productos son 100% originales y cuentan con garantía de fábrica respaldada por marcas oficiales como Indeco, 3M, Philips, Truper, Stanley, Sika y Artesco. Entregamos fichas técnicas y certificados de calidad para obras.',
  },
  {
    id: 4,
    question: '¿Cuáles son las formas de pago aceptadas para empresas?',
    answer:
      'Aceptamos transferencias bancarias directas a nuestras cuentas corrientes BCP, BBVA e Interbank, depósitos en efectivo, cheques certificados y pagos digitales mediante Yape y Plin corporativo. Emitimos Factura o Boleta electrónica según requerimiento.',
  },
  {
    id: 5,
    question: '¿Cómo puedo solicitar una cotización formal para licitaciones o proyectos?',
    answer:
      'Puedes armar tu lista de cotización directamente en este catálogo web y enviarla con un solo clic a nuestro WhatsApp oficial, o escribir a ventas@chamoimport.com adjuntando el requerimiento en Excel/PDF para atención de un ejecutivo comercial dedicado.',
  },
];

export const FaqAccordion: React.FC = () => {
  const [openIds, setOpenIds] = useState<number[]>([1]);

  const toggleFaq = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <section id="faq" style={{ padding: 'var(--space-12) 0', backgroundColor: 'var(--color-surface)' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          <div className="badge badge-accent" style={{ marginBottom: 'var(--space-2)' }}>
            RESOLVEMOS TUS DUDAS
          </div>
          <h2>Preguntas Frecuentes de Clientes Mayoristas</h2>
          <p style={{ margin: 'var(--space-2) 0 0' }}>
            Información clave sobre pedidos, despachos, formas de pago y garantías comerciales.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {FAQS.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--color-bg)',
                  overflow: 'hidden',
                  transition: 'border-color var(--transition-fast)',
                }}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  style={{
                    width: '100%',
                    padding: 'var(--space-4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-3)',
                    textAlign: 'left',
                    fontWeight: 600,
                    fontSize: 'var(--font-size-base)',
                    color: isOpen ? 'var(--color-primary)' : 'var(--color-secondary)',
                    backgroundColor: isOpen ? 'var(--color-surface)' : 'transparent',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <HelpCircle size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                    <span>{faq.question}</span>
                  </div>
                  <ChevronDown
                    size={20}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                      transition: 'transform var(--transition-fast)',
                      flexShrink: 0,
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    style={{
                      padding: 'var(--space-4)',
                      paddingTop: '0',
                      backgroundColor: 'var(--color-surface)',
                      color: 'var(--color-text-muted)',
                      fontSize: 'var(--font-size-sm)',
                      lineHeight: 1.6,
                      borderTop: '1px solid var(--color-border)',
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

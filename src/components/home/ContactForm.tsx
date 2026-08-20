import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Phone, Mail, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';

interface FormData {
  nombre: string;
  correo: string;
  telefono: string;
  empresa: string;
  mensaje: string;
}

interface FormErrors {
  nombre?: string;
  correo?: string;
  telefono?: string;
  mensaje?: string;
}

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    correo: '',
    telefono: '',
    empresa: '',
    mensaje: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio.';
    }

    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo electrónico es obligatorio.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
      newErrors.correo = 'Ingresa un correo electrónico válido.';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono de contacto es obligatorio.';
    } else if (!/^[0-9+() -]{7,15}$/.test(formData.telefono)) {
      newErrors.telefono = 'Ingresa un número telefónico válido (mínimo 7 dígitos).';
    }

    if (!formData.mensaje.trim() || formData.mensaje.trim().length < 10) {
      newErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // Ignore if not loaded
      }
    }, 800);
  };

  const handleReset = () => {
    setFormData({ nombre: '', correo: '', telefono: '', empresa: '', mensaje: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contacto" style={{ padding: 'var(--space-12) 0', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--space-8)',
            alignItems: 'start',
          }}
        >
          {/* Columna Info de Atención */}
          <div>
            <div className="badge badge-primary" style={{ marginBottom: 'var(--space-2)' }}>
              ATENCIÓN PERSONALIZADA
            </div>
            <h2>Ponte en Contacto con un Asesor Comercial</h2>
            <p style={{ margin: 'var(--space-3) 0 var(--space-6)', lineHeight: 1.6 }}>
              ¿Tienes una lista de materiales para licitación, requieres lista de precios mayorista actualizada o asesoría técnica? Nuestro equipo está listo para atenderte.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(0, 87, 187, 0.1)',
                    color: 'var(--color-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Phone size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>Teléfonos de Atención</h4>
                  <p style={{ fontSize: 'var(--font-size-xs)', margin: 0 }}>+51 987 654 321 / (01) 456-7890</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(0, 51, 102, 0.1)',
                    color: 'var(--color-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Mail size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>Correo Electrónico</h4>
                  <p style={{ fontSize: 'var(--font-size-xs)', margin: 0 }}>ventas@chamoimport.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(0, 114, 206, 0.1)',
                    color: 'var(--color-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--font-size-sm)', margin: 0 }}>Oficina y Almacén Central</h4>
                  <p style={{ fontSize: 'var(--font-size-xs)', margin: 0 }}>Av. Argentina 2450, Cercado de Lima, Lima</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              padding: 'var(--space-6)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-8) 0' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'rgba(22, 163, 74, 0.1)',
                    color: 'var(--color-success)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto var(--space-4)',
                  }}
                >
                  <CheckCircle size={36} />
                </div>
                <h3 style={{ marginBottom: 'var(--space-2)' }}>¡Mensaje Enviado con Éxito!</h3>
                <p style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-6)' }}>
                  Gracias <strong>{formData.nombre}</strong>. Hemos recibido tu solicitud y un asesor comercial te contactará en menos de 2 horas hábiles.
                </p>
                <button onClick={handleReset} className="btn btn-primary">
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                <h3 style={{ fontSize: 'var(--font-size-md)', marginBottom: 'var(--space-1)' }}>
                  Envíanos tu Requerimiento
                </h3>
                <p style={{ fontSize: 'var(--font-size-xs)', marginBottom: 'var(--space-2)' }}>
                  Completa tus datos y te responderemos a la brevedad.
                </p>

                {/* Nombre */}
                <div>
                  <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    placeholder="Ej. Carlos Mendoza"
                    style={{ width: '100%' }}
                  />
                  {errors.nombre && (
                    <span style={{ color: 'var(--color-danger)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                      <AlertCircle size={12} /> {errors.nombre}
                    </span>
                  )}
                </div>

                {/* Correo y Teléfono en dos columnas */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                  <div>
                    <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      value={formData.correo}
                      onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                      placeholder="carlos@empresa.com"
                      style={{ width: '100%' }}
                    />
                    {errors.correo && (
                      <span style={{ color: 'var(--color-danger)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                        <AlertCircle size={12} /> {errors.correo}
                      </span>
                    )}
                  </div>

                  <div>
                    <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                      Teléfono / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      placeholder="987 654 321"
                      style={{ width: '100%' }}
                    />
                    {errors.telefono && (
                      <span style={{ color: 'var(--color-danger)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                        <AlertCircle size={12} /> {errors.telefono}
                      </span>
                    )}
                  </div>
                </div>

                {/* Empresa opcional */}
                <div>
                  <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Empresa / Razón Social / RUC (Opcional)
                  </label>
                  <input
                    type="text"
                    value={formData.empresa}
                    onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                    placeholder="Ej. Distribuciones Mendoza S.A.C."
                    style={{ width: '100%' }}
                  />
                </div>

                {/* Mensaje */}
                <div>
                  <label style={{ fontSize: 'var(--font-size-xs)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
                    Mensaje o Lista de Productos *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    placeholder="Describe los productos, volúmenes o consultas que deseas cotizar..."
                    style={{ width: '100%', resize: 'vertical' }}
                  />
                  {errors.mensaje && (
                    <span style={{ color: 'var(--color-danger)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                      <AlertCircle size={12} /> {errors.mensaje}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%', marginTop: 'var(--space-2)' }}
                >
                  <Send size={18} />
                  {isSubmitting ? 'Enviando requerimiento...' : 'Enviar Solicitud de Cotización'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

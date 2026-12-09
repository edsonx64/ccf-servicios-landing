import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, Lock, FileText, CheckCircle2 } from 'lucide-react';

interface PrivacyTermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTabChange?: (tab: 'privacy' | 'terms' | 'nda') => void;
  initialTab?: 'privacy' | 'terms' | 'nda';
}

export const PrivacyTermsModal: React.FC<PrivacyTermsModalProps> = ({
  isOpen,
  onClose,
  onTabChange,
  initialTab = 'privacy'
}) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'nda'>(initialTab);

  useEffect(() => {
    if (isOpen) setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  const selectTab = (tab: 'privacy' | 'terms' | 'nda') => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#181818] border border-neutral-700 rounded-2xl max-w-3xl w-full p-6 sm:p-8 space-y-6 my-8 relative shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-neutral-800 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded bg-neutral-900 border border-neutral-800 text-[#1FBBA3]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#E0445C] uppercase tracking-wider block">
                Marco Legal & Seguridad Corporativa
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                TÉRMINOS, PRIVACIDAD & PROTECCIÓN DE MARCAS
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 border-b border-neutral-800 pb-2 text-xs shrink-0">
          <button
            onClick={() => selectTab('privacy')}
            className={`px-3 py-1.5 font-medium rounded transition-colors ${
              activeTab === 'privacy'
                ? 'bg-[#E0445C] text-white font-semibold'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Política de Privacidad
          </button>
          <button
            onClick={() => selectTab('terms')}
            className={`px-3 py-1.5 font-medium rounded transition-colors ${
              activeTab === 'terms'
                ? 'bg-[#E0445C] text-white font-semibold'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Términos de Servicio
          </button>
          <button
            onClick={() => selectTab('nda')}
            className={`px-3 py-1.5 font-medium rounded transition-colors ${
              activeTab === 'nda'
                ? 'bg-[#E0445C] text-white font-semibold'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Acuerdo de Confidencialidad (NDA)
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto space-y-5 text-xs text-neutral-300 leading-relaxed pr-2">
          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  1. Declaración de Privacidad y Tratamiento de Datos
                </h4>
                <p>
                  En <strong>Cochabamba College of Fashion</strong> respetamos la privacidad y la confidencialidad de los datos de cada diseñador, marca de moda y empresa de retail que confía en nuestros servicios. Esta política describe cómo recolectamos, almacenamos y protegemos la información transmitida a través de nuestra plataforma web y canales de cotización.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  2. Datos Recolectados
                </h4>
                <p>
                  Los datos solicitados en los formularios de cotización y agendamiento (nombre, marca comercial, correo electrónico, teléfono/WhatsApp, volúmenes operativos y catálogo de servicios de interés) son utilizados exclusivamente para:
                </p>
                <ul className="list-disc pl-5 mt-1.5 space-y-1 text-neutral-300">
                  <li>Formular cotizaciones técnicas personalizadas y calcular estimaciones de ROI.</li>
                  <li>Coordinar las reuniones virtuales de consultoría de 30 minutos a través de Google Meet.</li>
                  <li>Establecer contacto directo por canales oficiales autorizados por el cliente.</li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  Uso de Google Calendar, Meet y Gmail
                </h4>
                <p>
                  La aplicación utiliza la cuenta de Google empresarial autorizada de Cochabamba College of Fashion. No es necesario que los visitantes conecten su propia cuenta de Google para solicitar una propuesta o reservar una reunión.
                </p>
                <p className="mt-2">
                  Para gestionar una reserva, la aplicación crea un evento en Google Calendar y solicita un enlace de Google Meet. El evento incluye la fecha y hora, el nombre del cliente, su marca, correo electrónico y teléfono o WhatsApp. La aplicación consulta el evento para obtener el enlace y puede eliminarlo si falla la creación de la reunión.
                </p>
                <p className="mt-2">
                  La aplicación utiliza Gmail de la cuenta empresarial para enviar las solicitudes de propuesta a CCF, con copia al cliente, y para enviar confirmaciones de reunión al cliente, con copia a CCF. Estos mensajes pueden incluir los datos de contacto, la información proporcionada en el formulario, los detalles de la reunión y un resumen de cotización adjunto cuando corresponda. Google recibe y procesa esta información para prestar estos servicios.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  Almacenamiento y conservación
                </h4>
                <p>
                  Las reservas se almacenan en la base de datos del servidor con el nombre, marca, correo, teléfono, fecha y horario, estado de la reserva y del correo, identificador del evento y enlace de Meet. Los eventos y correos también se conservan en los servicios de Google asociados a la cuenta empresarial. Algunas preferencias y datos de la página pueden guardarse en el almacenamiento local del navegador.
                </p>
                <p className="mt-2">
                  Actualmente no hay un plazo de conservación definido ni una eliminación automática de las reservas. Para solicitar acceso, rectificación o eliminación, utiliza el canal de contacto indicado más abajo.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  Cookies de Marketing y Meta Pixel
                </h4>
                <p>
                  Con tu consentimiento, utilizamos Meta Pixel para medir visitas e interacciones en esta plataforma. Si aceptas las cookies de marketing, Meta puede recibir datos de navegación y eventos como visitas, uso de secciones, envíos exitosos de formularios, citas confirmadas e interacciones con WhatsApp. Puedes rechazar o cambiar tu elección en cualquier momento desde “Preferencias de cookies” en el pie de página.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  3. No Comercialización de Datos
                </h4>
                <p>
                  No vendemos ni alquilamos información de clientes. Los datos necesarios para gestionar reuniones y comunicaciones se comparten con Google como proveedor de Calendar, Meet y Gmail, según se describe en esta política.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  4. Canales de Contacto para Derechos ARCO
                </h4>
                <p>
                  Para ejercer sus derechos de acceso, rectificación o eliminación de sus datos de contacto de nuestros registros, puede enviar un correo formal a: <span className="text-[#1FBBA3] font-mono">info@cochabambacollegeoffashion.com</span>.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  1. Alcance de las Propuestas y Cotizaciones
                </h4>
                <p>
                  Los montos generados por la calculadora interactiva constituyen valores referenciales y de dimensionamiento basados en parámetros de escala comercial (*Boutique*, *En Expansión* y *Cadena Retail*). La cotización final se valida mediante una reunión técnica de diagnóstico donde se define la arquitectura detallada, integraciones de pasarelas de pago y plazos de entrega en cronograma Gantt.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  2. Propiedad Intelectual de Colecciones y Diseños
                </h4>
                <p>
                  Todo material visual, bocetos, moldes, fotografías de prendas, gemelos digitales 3D y marcas registradas suministrados por el cliente pertenecen estrictamente a su creador y marca. Cochabamba College of Fashion actúa exclusivamente como arquitecto y desarrollador del ecosistema tecnológico.
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  3. Entregables y Transferencia de Código
                </h4>
                <p>
                  Una vez concluido el despliegue del proyecto y liquidados los hitos pactados en el contrato de desarrollo, se transfiere al cliente el acceso de administrador pleno a sus plataformas (repositorios, consolas cloud, paneles ERP/POS y pasarelas de cobro).
                </p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  4. Garantía Técnica y Soporte
                </h4>
                <p>
                  Todos nuestros desarrollos cuentan con un periodo de garantía post-lanzamiento para corrección de bugs, estabilización de pasarelas de pago y capacitación operativa a los colaboradores del cliente.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'nda' && (
            <div className="space-y-4">
              <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-lg flex items-center gap-3">
                <Lock className="w-5 h-5 text-[#E0445C] shrink-0" />
                <span className="text-neutral-200">
                  Garantía de confidencialidad estricta para colecciones no lanzadas, campañas estratégicas y cifras de ventas.
                </span>
              </div>

              <div>
                <h4 className="text-sm font-bold text-white mb-1">
                  Compromiso de No Divulgación (Pre-Lanzamiento y Operaciones)
                </h4>
                <p>
                  En la industria de la moda, el secreto comercial y la exclusividad de colecciones de temporada son de vital importancia. Cochabamba College of Fashion se compromete a:
                </p>
                <ul className="list-disc pl-5 mt-1.5 space-y-1 text-neutral-300">
                  <li>Firmar acuerdos NDA bilaterales previo al acceso a inventarios o bocetos inéditos.</li>
                  <li>Proteger la identidad y catálogo 3D de colecciones antes de su fecha oficial de lanzamiento o desfile.</li>
                  <li>Custodiar bajo estándares de ciberseguridad las credenciales de pasarelas de pago y bases de datos de clientes VIP.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-neutral-800 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-neutral-400">
            Contacto legal: <span className="text-neutral-200">info@cochabambacollegeoffashion.com</span>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#E0445C] hover:bg-[#c9354b] rounded transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { QuoteLead } from '../types';
import { SERVICES_LIST } from '../data/servicesData';
import { 
  ShieldCheck, 
  X, 
  Search, 
  Filter, 
  Download, 
  Phone, 
  Mail, 
  Calendar, 
  FileText, 
  CheckCircle, 
  Edit3, 
  DollarSign, 
  Clock, 
  TrendingUp,
  Sliders
} from 'lucide-react';

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  leads: QuoteLead[];
  onUpdateLeadStatus: (leadId: string, status: QuoteLead['status']) => void;
  onAddLeadNote: (leadId: string, note: string) => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  leads,
  onUpdateLeadStatus,
  onAddLeadNote
}) => {
  const [activeTab, setActiveTab] = useState<'quotes' | 'pricing' | 'stats'>('quotes');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedLead, setSelectedLead] = useState<QuoteLead | null>(null);
  const [noteInput, setNoteInput] = useState('');

  if (!isOpen) return null;

  // Filter leads
  const filteredLeads = leads.filter(l => {
    const matchesSearch = 
      l.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.brandName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate metrics
  const totalPipelineUSD = leads.reduce((acc, l) => acc + l.totalEstimateUSD, 0);
  const totalPipelineBOB = leads.reduce((acc, l) => acc + l.totalEstimateBOB, 0);
  const meetsScheduledCount = leads.filter(l => l.status === 'reunion_agendada' || l.scheduledMeet).length;
  const closedWonCount = leads.filter(l => l.status === 'ganado').length;

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['ID,Fecha,Cliente,Marca,Email,Telefono,Escala,Servicios,Total USD,Total BOB,Plazo,Estado,Notas'];
    const rows = leads.map(l => {
      const cleanServices = `"${l.selectedServices.join('; ')}"`;
      const cleanNotes = `"${(l.notes || '').replace(/"/g, '""')}"`;
      return `${l.id},${l.createdAt},"${l.clientName}","${l.brandName}",${l.email},${l.phone},"${l.scale}",${cleanServices},${l.totalEstimateUSD},${l.totalEstimateBOB},"${l.estimatedWeeks}",${l.status},${cleanNotes}`;
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `historial-cotizaciones-ccf-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: QuoteLead['status']) => {
    switch (status) {
      case 'nuevo':
        return <span className="text-[10px] font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">Nuevo</span>;
      case 'contactado':
        return <span className="text-[10px] font-semibold text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded">Contactado</span>;
      case 'reunion_agendada':
        return <span className="text-[10px] font-semibold text-[#1FBBA3] bg-[#1FBBA3]/10 px-2 py-0.5 rounded">Meet Agendado</span>;
      case 'propuesta_enviada':
        return <span className="text-[10px] font-semibold text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded">Propuesta Enviada</span>;
      case 'ganado':
        return <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded">Ganado</span>;
      case 'cerrado':
        return <span className="text-[10px] font-semibold text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded">Cerrado</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-[#181818] border border-neutral-700 rounded-2xl max-w-5xl w-full h-[90vh] flex flex-col shadow-2xl relative overflow-hidden">
        {/* Top Header */}
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-[#141414]">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-neutral-900 border border-neutral-800 text-[#1FBBA3]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-xl font-bold text-white uppercase tracking-wide">
                  Panel de Gestión & Historial de Cotizaciones
                </span>
                <span className="text-[10px] font-mono bg-neutral-800 px-1.5 py-0.5 rounded text-neutral-400">
                  CRM v1.0
                </span>
              </div>
              <span className="text-xs text-neutral-400">
                Cochabamba College of Fashion · Digital Architecture
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#1FBBA3]" />
              <span>Exportar CSV</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 py-2.5 bg-[#161616] border-b border-neutral-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setActiveTab('quotes')}
              className={`px-3 py-1.5 font-medium rounded transition-colors ${
                activeTab === 'quotes' ? 'bg-[#E0445C] text-white font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Historial de Cotizaciones ({leads.length})
            </button>
            <button
              onClick={() => setActiveTab('pricing')}
              className={`px-3 py-1.5 font-medium rounded transition-colors ${
                activeTab === 'pricing' ? 'bg-[#E0445C] text-white font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Catálogo de Servicios & Tarifas
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`px-3 py-1.5 font-medium rounded transition-colors ${
                activeTab === 'stats' ? 'bg-[#E0445C] text-white font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              Métricas Pipeline
            </button>
          </div>

          <div className="text-xs text-neutral-400 hidden md:block font-mono">
            Pipeline Activo: <strong className="text-white">${totalPipelineUSD.toLocaleString()} USD</strong>
          </div>
        </div>

        {/* Tab 1: Quotes List and Detail */}
        {activeTab === 'quotes' && (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Left Sub-column: Quotes Table */}
            <div className="w-full md:w-3/5 border-r border-neutral-800 flex flex-col overflow-hidden">
              {/* Filter controls */}
              <div className="p-3 bg-[#1C1C1C] border-b border-neutral-800 flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar por cliente, marca o ID..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 text-xs bg-neutral-900 border border-neutral-700 rounded text-white focus:outline-none focus:border-[#E0445C]"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="px-2.5 py-1.5 text-xs bg-neutral-900 border border-neutral-700 rounded text-neutral-300 focus:outline-none"
                >
                  <option value="all">Todos los Estados</option>
                  <option value="nuevo">Nuevo</option>
                  <option value="contactado">Contactado</option>
                  <option value="reunion_agendada">Meet Agendado</option>
                  <option value="propuesta_enviada">Propuesta Enviada</option>
                  <option value="ganado">Ganado</option>
                </select>
              </div>

              {/* Quotes Row List */}
              <div className="flex-1 overflow-y-auto divide-y divide-neutral-800/80">
                {filteredLeads.length === 0 ? (
                  <div className="py-12 text-center text-xs text-neutral-500">
                    No se encontraron cotizaciones con ese criterio.
                  </div>
                ) : (
                  filteredLeads.map(lead => {
                    const isSelected = selectedLead?.id === lead.id;
                    return (
                      <div
                        key={lead.id}
                        onClick={() => {
                          setSelectedLead(lead);
                          setNoteInput(lead.notes || '');
                        }}
                        className={`p-3.5 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                          isSelected ? 'bg-neutral-800/80 border-l-4 border-[#E0445C]' : 'hover:bg-neutral-900/60'
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-white">
                              {lead.brandName}
                            </span>
                            <span className="text-[10px] text-neutral-400">· {lead.clientName}</span>
                          </div>
                          <div className="text-[11px] text-neutral-400 truncate">
                            {lead.selectedServices.join(', ')}
                          </div>
                          <div className="flex items-center gap-2 text-[10px] text-neutral-500 font-mono">
                            <span>{lead.id}</span>
                            <span>•</span>
                            <span>{new Date(lead.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0 space-y-1">
                          <div className="font-mono text-xs font-bold text-[#1FBBA3]">
                            ${lead.totalEstimateUSD.toLocaleString()} USD
                          </div>
                          {getStatusBadge(lead.status)}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Sub-column: Lead Detail View */}
            <div className="w-full md:w-2/5 bg-[#141414] p-5 overflow-y-auto flex flex-col justify-between">
              {selectedLead ? (
                <div className="space-y-5">
                  <div className="flex items-start justify-between border-b border-neutral-800 pb-3">
                    <div>
                      <span className="font-mono text-[10px] text-[#E0445C] block uppercase">
                        Detalle de Cotización {selectedLead.id}
                      </span>
                      <h4 className="font-display text-xl font-bold text-white mt-0.5">
                        {selectedLead.brandName}
                      </h4>
                      <span className="text-xs text-neutral-400">{selectedLead.clientName}</span>
                    </div>
                    <div>{getStatusBadge(selectedLead.status)}</div>
                  </div>

                  {/* Actions for Status Change */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold uppercase text-neutral-400 block">
                      Actualizar Estado del Lead:
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                      {(['nuevo', 'contactado', 'reunion_agendada', 'propuesta_enviada', 'ganado', 'cerrado'] as const).map(st => (
                        <button
                          key={st}
                          onClick={() => onUpdateLeadStatus(selectedLead.id, st)}
                          className={`py-1 px-1.5 rounded border capitalize text-center ${
                            selectedLead.status === st
                              ? 'border-[#E0445C] bg-[#E0445C]/20 text-white font-semibold'
                              : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {st.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Contact Direct Links */}
                  <div className="p-3 bg-neutral-900 rounded border border-neutral-800 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-neutral-300">
                      <span className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Email:</span>
                      </span>
                      <a href={`mailto:${selectedLead.email}`} className="text-white hover:underline truncate max-w-[180px]">
                        {selectedLead.email}
                      </a>
                    </div>
                    <div className="flex items-center justify-between text-neutral-300">
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                        <span>WhatsApp / Tel:</span>
                      </span>
                      <a
                        href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(selectedLead.clientName)},%20te%20escribimos%20de%20Cochabamba%20College%20of%20Fashion%20respecto%20a%20tu%20cotizaci%C3%B3n.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#25D366] font-semibold hover:underline"
                      >
                        {selectedLead.phone}
                      </a>
                    </div>
                    {selectedLead.scheduledMeet && (
                      <div className="flex items-center justify-between text-neutral-300 pt-1 border-t border-neutral-800">
                        <span className="flex items-center gap-1.5 text-[#1FBBA3]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Google Meet:</span>
                        </span>
                        <span className="text-white font-medium">{selectedLead.scheduledMeet}</span>
                      </div>
                    )}
                  </div>

                  {/* Technical Scope Breakdown */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-semibold uppercase text-neutral-400 block">
                      Servicios Seleccionados:
                    </span>
                    <div className="space-y-1">
                      {selectedLead.selectedServices.map((srv, i) => (
                        <div key={i} className="text-xs text-neutral-300 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E0445C]" />
                          <span>{srv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Financials & Timeline */}
                  <div className="p-3 bg-neutral-900 rounded border border-neutral-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase font-mono block">Presupuesto Estimado</span>
                      <span className="font-mono text-base font-bold text-white">
                        ${selectedLead.totalEstimateUSD.toLocaleString()} USD
                      </span>
                      <span className="text-[11px] text-neutral-400 block">
                        ~{selectedLead.totalEstimateBOB.toLocaleString()} Bs
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-neutral-400 uppercase font-mono block">Plazo Estimado</span>
                      <span className="text-xs font-semibold text-[#1FBBA3] block">
                        {selectedLead.estimatedWeeks}
                      </span>
                    </div>
                  </div>

                  {/* Notes / Internal CRM Log */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-semibold uppercase text-neutral-400 block">
                      Notas Internas / Seguimiento:
                    </label>
                    <textarea
                      rows={2}
                      value={noteInput}
                      onChange={e => setNoteInput(e.target.value)}
                      placeholder="Añadir notas sobre la llamada, intereses o ajustes de precio..."
                      className="w-full p-2 text-xs bg-neutral-900 border border-neutral-700 rounded text-neutral-200 focus:outline-none focus:border-[#E0445C]"
                    />
                    <button
                      type="button"
                      onClick={() => onAddLeadNote(selectedLead.id, noteInput)}
                      className="py-1 px-3 text-xs bg-neutral-800 hover:bg-neutral-700 text-white rounded transition-colors font-medium"
                    >
                      Guardar Nota
                    </button>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-center p-8 text-neutral-500 text-xs">
                  Selecciona una cotización de la lista izquierda para revisar el alcance, actualizar estado o contactar al cliente.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Pricing & Services Catalog */}
        {activeTab === 'pricing' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            <div className="max-w-2xl space-y-1">
              <h4 className="font-display text-2xl font-bold text-white">
                DESGLOSE DE SERVICIOS & VALORES DE INVERSIÓN
              </h4>
              <p className="text-xs text-neutral-300">
                A continuación se muestra la lista estructurada de los 7 macro-ecosistemas y sus 13 soluciones técnicas.
              </p>
            </div>

            <div className="border border-neutral-800 rounded-lg overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#1C1C1C] text-neutral-400 font-mono uppercase text-[10px] border-b border-neutral-800">
                  <tr>
                    <th className="p-3">Módulo</th>
                    <th className="p-3">Servicio / Solución</th>
                    <th className="p-3">Entrega</th>
                    <th className="p-3">Tarifa USD Base</th>
                    <th className="p-3">Tarifa BOB Base</th>
                    <th className="p-3">Impacto Proyectado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800 bg-neutral-900/60 text-neutral-200">
                  {SERVICES_LIST.map(srv => (
                    <tr key={srv.id} className="hover:bg-neutral-800/40">
                      <td className="p-3 font-mono text-[#E0445C] font-semibold">{srv.number}</td>
                      <td className="p-3 font-medium text-white">
                        <div>{srv.name}</div>
                        <div className="text-[11px] text-neutral-400 max-w-xs">{srv.shortDescription}</div>
                      </td>
                      <td className="p-3 font-mono text-neutral-400">{srv.estimatedWeeks} semanas</td>
                      <td className="p-3 font-mono font-bold text-white">${srv.basePriceUSD.toLocaleString()}</td>
                      <td className="p-3 font-mono text-neutral-300">{srv.basePriceBOB.toLocaleString()} Bs</td>
                      <td className="p-3 text-[11px] text-[#1FBBA3] max-w-xs">{srv.businessImpact}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-400 space-y-1">
              <div className="text-white font-semibold">ℹ️ Nota para el Administrador:</div>
              <p>
                Los valores monetarios mostrados corresponden al baseline inicial calculado para el dimensionamiento del servicio. Si deseas calibrar o proporcionar tarifas oficiales fijas, puedes comunicarlas y se sincronizarán directamente.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Stats & Metrics */}
        {activeTab === 'stats' && (
          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            <h4 className="font-display text-2xl font-bold text-white">
              MÉTRICAS DE RENDIMIENTO COMERCIAL
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="bg-[#1C1C1C] p-4 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 uppercase font-mono block">Cotizaciones Totales</span>
                <span className="font-display text-3xl font-bold text-white">{leads.length}</span>
              </div>
              <div className="bg-[#1C1C1C] p-4 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 uppercase font-mono block">Pipeline Potencial</span>
                <span className="font-display text-3xl font-bold text-[#E0445C]">${totalPipelineUSD.toLocaleString()}</span>
              </div>
              <div className="bg-[#1C1C1C] p-4 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 uppercase font-mono block">Citas Meet Agendadas</span>
                <span className="font-display text-3xl font-bold text-[#1FBBA3]">{meetsScheduledCount}</span>
              </div>
              <div className="bg-[#1C1C1C] p-4 rounded-xl border border-neutral-800">
                <span className="text-[10px] text-neutral-400 uppercase font-mono block">Proyectos Cerrados</span>
                <span className="font-display text-3xl font-bold text-emerald-400">{closedWonCount}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../store';
import { Link } from 'react-router-dom';
import { Plus, Car, Calendar, FileText, ChevronRight, Trash2, Pencil } from 'lucide-react';
import { VehicleData } from '../types';
import { QuoteForm } from './QuoteForm';

export const QuoteList = () => {
    const { quotes, addQuote, updateQuoteInfo, deleteQuote } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
    const [activeQuoteId, setActiveQuoteId] = useState<string | null>(null);
    const [vehicleForm, setVehicleForm] = useState<VehicleData>({ modelo: '', ano: '', motor: '', obs: '' });

    const openCreate = () => {
        setModalMode('create');
        setActiveQuoteId(null);
        setVehicleForm({ modelo: '', ano: '', motor: '', obs: '' });
        setIsModalOpen(true);
    };

    const openEdit = (quoteId: string, veiculo: VehicleData) => {
        setModalMode('edit');
        setActiveQuoteId(quoteId);
        setVehicleForm(veiculo);
        setIsModalOpen(true);
    };

    const handleSubmit = (data: VehicleData) => {
        if (modalMode === 'create') {
            addQuote(data);
        } else if (activeQuoteId) {
            updateQuoteInfo(activeQuoteId, data);
        }
        setIsModalOpen(false);
        setActiveQuoteId(null);
        setVehicleForm({ modelo: '', ano: '', motor: '', obs: '' });
    };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Cotações</h1>
            <p className="text-gray-500 dark:text-gray-400">Gerencie suas solicitações de preços.</p>
        </div>
                <button
                    onClick={openCreate}
                    className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-transform active:scale-95 shadow-lg shadow-primary-600/20"
                >
                    <Plus size={20} />
                    Nova Cotação
                </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {quotes.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                <FileText size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Nenhuma cotação encontrada.</p>
            </div>
        ) : (
            quotes.map(quote => (
            <div key={quote.id} className="group bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-700 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <Link to={`/cotacao/${quote.id}`} className="flex-1 w-full">
                    <div className="flex items-start gap-4">
                        <div className="bg-primary-50 dark:bg-primary-900/30 p-3 rounded-lg text-primary-600 dark:text-primary-400">
                            <Car size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                {quote.veiculo.modelo}
                            </h3>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400 mt-1">
                                <span>Ano: {quote.veiculo.ano}</span>
                                <span>Motor: {quote.veiculo.motor}</span>
                            </div>
                            <div className="mt-2 flex gap-2">
                                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                                    quote.status === 'Nova' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                                    quote.status === 'Parcial' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                                    'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                }`}>
                                    {quote.status}
                                </span>
                                <span className="text-xs flex items-center gap-1 text-gray-400">
                                    <Calendar size={12} />
                                    {new Date(quote.createdAt).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                    </div>
                </Link>
                
                <div className="flex items-center gap-3 w-full md:w-auto justify-end border-t md:border-t-0 pt-3 md:pt-0 border-gray-100 dark:border-gray-700">
                     <button 
                        onClick={() => deleteQuote(quote.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                        <Trash2 size={18} />
                    </button>
                    <button
                        onClick={() => openEdit(quote.id, quote.veiculo)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                        title="Editar cotação"
                    >
                        <Pencil size={18} />
                    </button>
                    <Link 
                        to={`/cotacao/${quote.id}`}
                        className="flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:underline"
                    >
                        Abrir <ChevronRight size={16} />
                    </Link>
                </div>
            </div>
            ))
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <QuoteForm
            title={modalMode === 'create' ? 'Nova Cotação' : 'Editar Cotação'}
            vehicle={vehicleForm}
            onChange={setVehicleForm}
            onSubmit={handleSubmit}
            onCancel={() => setIsModalOpen(false)}
            submitLabel={modalMode === 'create' ? 'Iniciar Cotação' : 'Salvar Alterações'}
          />
        </div>
      )}
    </div>
  );
};

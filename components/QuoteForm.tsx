import React from 'react';
import { VehicleData } from '../types';
import { X } from 'lucide-react';

interface QuoteFormProps {
  title: string;
  vehicle: VehicleData;
  onChange: (data: VehicleData) => void;
  onSubmit: (data: VehicleData) => void;
  onCancel: () => void;
  submitLabel?: string;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({
  title,
  vehicle,
  onChange,
  onSubmit,
  onCancel,
  submitLabel = 'Salvar'
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(vehicle);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 shadow-xl border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold dark:text-white">{title}</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
          <X size={24} />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Modelo do Veículo</label>
          <input
            required
            type="text"
            value={vehicle.modelo}
            onChange={e => onChange({ ...vehicle, modelo: e.target.value })}
            className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none dark:text-white"
            placeholder="Ex: Honda Civic"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Ano</label>
            <input
              required
              type="text"
              value={vehicle.ano}
              onChange={e => onChange({ ...vehicle, ano: e.target.value })}
              className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none dark:text-white"
              placeholder="Ex: 2020"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Motor</label>
            <input
              type="text"
              value={vehicle.motor}
              onChange={e => onChange({ ...vehicle, motor: e.target.value })}
              className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none dark:text-white"
              placeholder="Ex: 2.0"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Observações</label>
          <textarea
            value={vehicle.obs}
            onChange={e => onChange({ ...vehicle, obs: e.target.value })}
            className="w-full p-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none dark:text-white"
            rows={3}
          />
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={onCancel} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200 font-medium py-2.5 rounded-lg transition-colors">
            Cancelar
          </button>
          <button type="submit" className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2.5 rounded-lg transition-colors">
            {submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
};

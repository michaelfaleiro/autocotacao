import React, { useState, useEffect } from 'react';
import { QuoteItem } from '../types';

interface ItemFormValues {
  descricao: string;
  quantidadeSolicitada: number;
  obs: string;
}

interface ItemFormProps {
  title: string;
  initialValues?: ItemFormValues;
  onSubmit: (values: ItemFormValues) => void;
  onCancel: () => void;
  submitLabel?: string;
  variant?: 'create' | 'edit';
}

export const ItemForm: React.FC<ItemFormProps> = ({
  title,
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Salvar',
  variant = 'edit'
}) => {
  const [values, setValues] = useState<ItemFormValues>({ descricao: '', quantidadeSolicitada: 1, obs: '' });

  useEffect(() => {
    if (initialValues) setValues(initialValues);
  }, [initialValues]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  const wrapperClasses = variant === 'edit'
    ? 'p-4 bg-yellow-50/50 dark:bg-yellow-900/10 border-t border-yellow-200 dark:border-yellow-900/30'
    : 'p-4 bg-primary-50/50 dark:bg-primary-900/10 border-t border-primary-100 dark:border-primary-900/30';

  const formBorderClasses = variant === 'edit'
    ? 'border-yellow-200 dark:border-yellow-900/30'
    : 'border-primary-100 dark:border-primary-900/30';

  const focusRingColor = variant === 'edit' ? 'focus:ring-yellow-500' : 'focus:ring-primary-500';

  const submitBtnClasses = variant === 'edit'
    ? 'bg-yellow-600 hover:bg-yellow-700'
    : 'bg-primary-600 hover:bg-primary-700';

  return (
    <div className={wrapperClasses}>
      <form onSubmit={handleSubmit} className={`grid grid-cols-1 md:grid-cols-12 gap-3 p-4 bg-white dark:bg-gray-900 rounded-lg border ${formBorderClasses} shadow-sm`}>
        <div className="col-span-12 md:col-span-6">
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Descrição</label>
          <input
            type="text"
            value={values.descricao}
            onChange={e => setValues(v => ({ ...v, descricao: e.target.value }))}
            className={`w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 ${focusRingColor} focus:border-transparent outline-none transition-all`}
            required
            placeholder="Ex: Pastilha de freio"
          />
        </div>
        <div className="col-span-12 md:col-span-2">
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Quantidade</label>
          <input
            type="number"
            value={values.quantidadeSolicitada}
            onChange={e => setValues(v => ({ ...v, quantidadeSolicitada: Number(e.target.value) }))}
            min={1}
            className={`w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 ${focusRingColor} focus:border-transparent outline-none transition-all`}
            required
          />
        </div>
        <div className="col-span-12 md:col-span-3">
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Observações</label>
          <input
            type="text"
            value={values.obs}
            onChange={e => setValues(v => ({ ...v, obs: e.target.value }))}
            className={`w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 ${focusRingColor} focus:border-transparent outline-none transition-all`}
            placeholder="Opcional"
          />
        </div>
        <div className="col-span-12 md:col-span-1 flex items-end gap-2">
          <button type="submit" className={`w-full ${submitBtnClasses} text-white py-2.5 rounded-lg text-sm font-medium shadow-sm transition-all active:scale-95`}>{submitLabel}</button>
          <button type="button" onClick={onCancel} className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 py-2.5 rounded-lg text-sm font-medium shadow-sm transition-all">Cancelar</button>
        </div>
      </form>
    </div>
  );
};

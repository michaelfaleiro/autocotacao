import React, { useState } from 'react';
import { useApp } from '../store';
import { Trash2, UserPlus, Briefcase, User } from 'lucide-react';

export const SupplierManager = () => {
  const { suppliers, addSupplier, deleteSupplier } = useApp();
  const [formData, setFormData] = useState({ nomeFantasia: '', nomeVendedor: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nomeFantasia || !formData.nomeVendedor) return;
    addSupplier(formData);
    setFormData({ nomeFantasia: '', nomeVendedor: '' });
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Gerenciar Fornecedores</h1>
        <p className="text-gray-500 dark:text-gray-400">Cadastre seus contatos de confiança.</p>
      </header>

      {/* Form */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-gray-200 flex items-center gap-2">
          <UserPlus size={20} className="text-primary-500" />
          Novo Fornecedor
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome Fantasia</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Briefcase size={18} />
              </div>
              <input
                type="text"
                value={formData.nomeFantasia}
                onChange={e => setFormData({ ...formData, nomeFantasia: e.target.value })}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-colors dark:text-white"
                placeholder="Ex: Auto Peças Silva"
                required
              />
            </div>
          </div>
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome Vendedor</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <User size={18} />
              </div>
              <input
                type="text"
                value={formData.nomeVendedor}
                onChange={e => setFormData({ ...formData, nomeVendedor: e.target.value })}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-colors dark:text-white"
                placeholder="Ex: João Silva"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full md:w-auto px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
          >
            Cadastrar
          </button>
        </form>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {suppliers.length === 0 ? (
          <div className="col-span-full text-center py-10 text-gray-400">
            Nenhum fornecedor cadastrado.
          </div>
        ) : (
          suppliers.map(supplier => (
            <div key={supplier.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 flex justify-between items-center group hover:shadow-md transition-shadow">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{supplier.nomeFantasia}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <User size={14} />
                  {supplier.nomeVendedor}
                </p>
              </div>
              <button
                onClick={() => deleteSupplier(supplier.id)}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                title="Excluir"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

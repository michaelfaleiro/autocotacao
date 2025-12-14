import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../store';
import { QuoteStatus, SupplierPrice } from '../types';
import { ArrowLeft, Plus, Trash2, Check, Clock, Package, DollarSign, List, Truck, Award, ChevronDown, Pencil } from 'lucide-react';
import { ItemForm } from './ItemForm';

export const QuoteDetail = () => {
  const { id } = useParams<{ id: string }>();
  const {
    quotes, suppliers, updateQuoteStatus, addItemToQuote, deleteItemFromQuote, updateItemInQuote,
    addPriceToItem, updatePriceInItem, deletePriceFromItem, selectPriceForItem, getSupplierName
  } = useApp();

  const quote = quotes.find(q => q.id === id);

  // Local state for forms
  const [showItemForm, setShowItemForm] = useState(false);
  const [newItem, setNewItem] = useState({ descricao: '', quantidadeSolicitada: 1, obs: '' });

  const [showPricesForItemId, setShowPricesForItemId] = useState<string | null>(null); // For viewing prices
  const [showAddPriceForItemId, setShowAddPriceForItemId] = useState<string | null>(null); // For adding prices
  const [editingItemId, setEditingItemId] = useState<string | null>(null); // For editing items
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null); // For editing prices
  const [editingPrice, setEditingPrice] = useState<Partial<SupplierPrice>>({ quantidadeAtendida: 1, prazoEntrega: 'Imediato' });
  const [editingPriceDisplay, setEditingPriceDisplay] = useState('');
  const [newPrice, setNewPrice] = useState<Partial<SupplierPrice>>({ quantidadeAtendida: 1, prazoEntrega: 'Imediato' });
  const [priceDisplay, setPriceDisplay] = useState('');

  const [showSummary, setShowSummary] = useState(false);

  if (!quote) return <div className="text-center p-8">Cotação não encontrada.</div>;

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateQuoteStatus(quote.id, e.target.value as QuoteStatus);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    addItemToQuote(quote.id, newItem);
    setNewItem({ descricao: '', quantidadeSolicitada: 1, obs: '' });
    setShowItemForm(false);
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Remove characters that are not digits
    value = value.replace(/\D/g, "");

    if (value === "") {
        setPriceDisplay("");
        setNewPrice({ ...newPrice, preco: 0 });
        return;
    }

    const numberValue = parseInt(value, 10) / 100;

    // Format for display
    const formatted = numberValue.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    setPriceDisplay(formatted);
    setNewPrice({ ...newPrice, preco: numberValue });
  };

  const handleEditPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    // Remove characters that are not digits
    value = value.replace(/\D/g, "");

    if (value === "") {
        setEditingPriceDisplay("");
        setEditingPrice({ ...editingPrice, preco: 0 });
        return;
    }

    const numberValue = parseInt(value, 10) / 100;

    // Format for display
    const formatted = numberValue.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    setEditingPriceDisplay(formatted);
    setEditingPrice({ ...editingPrice, preco: numberValue });
  };

  const handleAddPrice = (e: React.FormEvent, itemId: string) => {
    e.preventDefault();
    if (!newPrice.supplierId || !newPrice.preco || !newPrice.marcaProduto) return;

    addPriceToItem(quote.id, itemId, {
      supplierId: newPrice.supplierId,
      preco: Number(newPrice.preco),
      marcaProduto: newPrice.marcaProduto,
      quantidadeAtendida: Number(newPrice.quantidadeAtendida || 1),
      prazoEntrega: newPrice.prazoEntrega || 'Imediato'
    });
    setNewPrice({ quantidadeAtendida: 1, prazoEntrega: 'Imediato' });
    setPriceDisplay('');
    setShowAddPriceForItemId(null);
  };

  // Grouped Summary Data
  const selectedPrices = quote.items
    .filter(i => i.selectedPriceId)
    .map(i => {
      const price = i.prices.find(p => p.id === i.selectedPriceId);
      return { item: i, price };
    })
    .filter(res => res.price);

  const bySupplier = selectedPrices.reduce((acc, curr) => {
    const sId = curr.price!.supplierId;
    if (!acc[sId]) acc[sId] = [];
    acc[sId].push(curr);
    return acc;
  }, {} as Record<string, typeof selectedPrices>);

  const totalCost = selectedPrices.reduce((sum, curr) => sum + (curr.price!.preco * curr.item.quantidadeSolicitada), 0);

    const handleExportPdf = (supplierFilterId?: string) => {
        if (typeof window === 'undefined') return;
        const suppliersToPrint = supplierFilterId ? [supplierFilterId] : Object.keys(bySupplier);
        const docTitle = supplierFilterId ? `Cotação - ${getSupplierName(supplierFilterId)}` : 'Cotação - Resumo Geral';

        const renderSupplierSection = (supplierId: string) => {
            const items = bySupplier[supplierId] || [];
            if (!items.length) return '';
            const supplierTotal = items.reduce((s, c) => s + (c.price!.preco * c.item.quantidadeSolicitada), 0);
            const rows = items.map(({ item, price }) => {
                const itemTotal = (price!.preco * item.quantidadeSolicitada).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
                return `
                    <tr>
                        <td style="padding:8px;border:1px solid #e5e7eb;">${item.descricao}</td>
                        <td style="padding:8px;border:1px solid #e5e7eb;">${price!.marcaProduto}</td>
                        <td style="padding:8px;border:1px solid #e5e7eb;">${item.quantidadeSolicitada}</td>
                        <td style="padding:8px;border:1px solid #e5e7eb;">${price!.prazoEntrega}</td>
                        <td style="padding:8px;border:1px solid #e5e7eb;">${price!.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                        <td style="padding:8px;border:1px solid #e5e7eb;font-weight:600;">${itemTotal}</td>
                    </tr>`;
            }).join('');

            return `
                <div style="margin-top:24px;">
                    <h3 style="margin:0 0 8px;font-size:16px;color:#111827;">${getSupplierName(supplierId)}</h3>
                    <table style="width:100%;border-collapse:collapse;font-size:13px;color:#111827;">
                        <thead>
                            <tr style="background:#f9fafb;">
                                <th style="padding:8px;border:1px solid #e5e7eb;text-align:left;">Item</th>
                                <th style="padding:8px;border:1px solid #e5e7eb;text-align:left;">Marca</th>
                                <th style="padding:8px;border:1px solid #e5e7eb;text-align:left;">Qtd</th>
                                <th style="padding:8px;border:1px solid #e5e7eb;text-align:left;">Prazo</th>
                                <th style="padding:8px;border:1px solid #e5e7eb;text-align:left;">Unitário</th>
                                <th style="padding:8px;border:1px solid #e5e7eb;text-align:left;">Total</th>
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                        <tfoot>
                            <tr style="background:#f3f4f6;font-weight:600;">
                                <td colspan="5" style="padding:8px;border:1px solid #e5e7eb;text-align:right;">Total do fornecedor</td>
                                <td style="padding:8px;border:1px solid #e5e7eb;">${supplierTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>`;
        };

        const supplierBlocks = suppliersToPrint.map(renderSupplierSection).join('');
        const vehicleInfo = `${quote.veiculo.modelo} (${quote.veiculo.ano}) - ${quote.veiculo.motor}`;

        const html = `
            <html>
                <head>
                    <meta charset="UTF-8" />
                    <title>${docTitle}</title>
                </head>
                <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; padding:24px; color:#111827;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
                        <div>
                            <h1 style="margin:0;font-size:20px;">${docTitle}</h1>
                            <p style="margin:4px 0 0;color:#4b5563;font-size:13px;">Veículo: ${vehicleInfo}</p>
                            <p style="margin:2px 0 0;color:#4b5563;font-size:13px;">Obs: ${quote.veiculo.obs || '—'}</p>
                        </div>
                        <div style="text-align:right;">
                            <p style="margin:0;color:#4b5563;font-size:13px;">Status: ${quote.status}</p>
                            <p style="margin:2px 0 0;color:#4b5563;font-size:13px;">Total estimado: ${totalCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                            <p style="margin:2px 0 0;color:#4b5563;font-size:13px;">Data: ${new Date().toLocaleDateString('pt-BR')}</p>
                        </div>
                    </div>
                    ${supplierBlocks || '<p style="margin-top:16px;">Nenhum preço selecionado.</p>'}
                </body>
            </html>`;

        const w = window.open('', '_blank');
        if (!w) return;
        w.document.write(html);
        w.document.close();
        w.focus();
    };

  if (showSummary) {
    return (
      <div className="space-y-6">
        <button onClick={() => setShowSummary(false)} className="flex items-center text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white mb-4">
          <ArrowLeft className="mr-2" size={20} /> Voltar para Edição
        </button>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
           <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold dark:text-white">Resumo da Cotação</h2>
            <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">Valor Total Estimado</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">
                    {totalCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </p>
            </div>
           </div>
                     <div className="flex flex-wrap gap-2 mb-4">
                         <button
                             onClick={() => handleExportPdf()}
                             className="px-3 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg shadow-sm"
                         >
                             Exportar PDF (Geral)
                         </button>
                     </div>

           <div className="grid gap-6">
             {Object.keys(bySupplier).map(supplierId => (
                                <div key={supplierId} className="border dark:border-gray-700 rounded-lg overflow-hidden">
                 <div className="bg-gray-50 dark:bg-gray-900 p-3 font-bold text-lg dark:text-white border-b dark:border-gray-700">
                                        <div className="flex items-center justify-between gap-2 flex-wrap">
                                            <span>{getSupplierName(supplierId)}</span>
                                            <button
                                                onClick={() => handleExportPdf(supplierId)}
                                                className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-200"
                                            >
                                                🖨️ PDF
                                            </button>
                                        </div>
                 </div>
                 <div className="divide-y dark:divide-gray-700">
                    {bySupplier[supplierId].map(({item, price}) => (
                      <div key={item.id} className="p-3 flex justify-between items-center bg-white dark:bg-gray-800">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{item.descricao}</p>
                          <p className="text-xs text-gray-500">{price?.marcaProduto} - Qtd: {item.quantidadeSolicitada}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900 dark:text-white">
                            {(price!.preco * item.quantidadeSolicitada).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                          </p>
                          <p className="text-xs text-gray-500">Unit: {price!.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                        </div>
                      </div>
                    ))}
                 </div>
                 <div className="p-3 bg-gray-50 dark:bg-gray-900 text-right text-sm font-semibold dark:text-gray-300">
                    Total Fornecedor: {bySupplier[supplierId].reduce((s, c) => s + (c.price!.preco * c.item.quantidadeSolicitada), 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
            <Link to="/" className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors text-gray-600 dark:text-gray-400">
                <ArrowLeft size={24} />
            </Link>
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {quote.veiculo.modelo} ({quote.veiculo.ano})
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">{quote.veiculo.motor} - {quote.veiculo.obs}</p>
            </div>
        </div>
        <div className="flex items-center gap-3">
            <div className="relative">
                <select
                    value={quote.status}
                    onChange={handleStatusChange}
                    className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block pl-4 pr-10 py-2.5 shadow-sm transition-shadow hover:border-gray-400 dark:hover:border-gray-500 cursor-pointer"
                >
                    <option value="Nova">Nova</option>
                    <option value="Parcial">Parcial</option>
                    <option value="Finalizada">Finalizada</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
            </div>

            <button
                onClick={() => setShowSummary(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
            >
                <List size={18} /> Resumo
            </button>
        </div>
      </div>

      {/* Items Section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
             <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                <Package size={20} /> Itens da Cotação
             </h2>
             <button
                onClick={() => setShowItemForm(!showItemForm)}
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium flex items-center gap-1 text-sm"
            >
                {showItemForm ? 'Cancelar' : <><Plus size={16} /> Adicionar Item</>}
            </button>
        </div>

        {/* Add Item Form */}
        {showItemForm && (
          <ItemForm
            title="Adicionar Item"
            initialValues={newItem}
            submitLabel="Adicionar"
                        variant="create"
                        onSubmit={(v) => { addItemToQuote(quote.id, v); setShowItemForm(false); setNewItem({ descricao:'', quantidadeSolicitada:1, obs:''}); }}
            onCancel={() => setShowItemForm(false)}
          />
        )}

        {/* Items List */}
        {quote.items.length === 0 ? (
             <div className="text-center py-10 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-dashed border-gray-300 dark:border-gray-700 text-gray-500">
                Nenhum item adicionado a esta cotação.
            </div>
        ) : (
            quote.items.map(item => (
                <div key={item.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                    <div className="p-4 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between md:items-center gap-2">
                        <div>
                            <div className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                                {item.descricao}
                                <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full">
                                    x{item.quantidadeSolicitada}
                                </span>
                            </div>
                            {item.obs && <p className="text-sm text-gray-500 dark:text-gray-400 italic">{item.obs}</p>}
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            <button
                                onClick={() => deleteItemFromQuote(quote.id, item.id)}
                                className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                            <button
                                onClick={() => setEditingItemId(editingItemId === item.id ? null : item.id)}
                                className={`text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded transition-colors ${
                                    editingItemId === item.id ? 'bg-gray-100 dark:bg-gray-700' : ''
                                }`}
                                title="Editar item"
                            >
                                <Pencil size={18} />
                            </button>
                            <button
                                onClick={() => setShowPricesForItemId(showPricesForItemId === item.id ? null : item.id)}
                                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors border ${
                                    showPricesForItemId === item.id
                                    ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800'
                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
                                }`}
                            >
                                {showPricesForItemId === item.id ? 'Fechar' : `Ver Preços (${item.prices.length})`}
                            </button>
                            <button
                                onClick={() => setShowAddPriceForItemId(showAddPriceForItemId === item.id ? null : item.id)}
                                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors border flex items-center gap-1 ${
                                    showAddPriceForItemId === item.id
                                    ? 'bg-primary-50 text-primary-700 border-primary-200 dark:bg-primary-900/20 dark:text-primary-400 dark:border-primary-800'
                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
                                }`}
                            >
                                <Plus size={14} /> {showAddPriceForItemId === item.id ? 'Cancelar' : 'Adicionar Preço'}
                            </button>
                        </div>
                    </div>

                    {/* Edit Item Form */}
                    {editingItemId === item.id && (
                      <ItemForm
                        title="Editar Item"
                        initialValues={{ descricao: item.descricao, quantidadeSolicitada: item.quantidadeSolicitada, obs: item.obs }}
                        submitLabel="Salvar"
                                                variant="edit"
                        onSubmit={(v) => { updateItemInQuote(quote.id, item.id, v); setEditingItemId(null); }}
                        onCancel={() => setEditingItemId(null)}
                      />
                    )}

                    {/* Add Price Form Section */}
                    {showAddPriceForItemId === item.id && (
                        <div className="p-4 bg-primary-50/50 dark:bg-primary-900/10 border-t border-primary-100 dark:border-primary-900/30">
                            <form onSubmit={(e) => handleAddPrice(e, item.id)} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-4 bg-white dark:bg-gray-900 rounded-lg border border-primary-100 dark:border-primary-900/30 shadow-sm">
                                <div className="md:col-span-3">
                                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Fornecedor</label>
                                    <div className="relative">
                                        <select
                                            className="appearance-none w-full pl-3 pr-8 py-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                            value={newPrice.supplierId || ''}
                                            onChange={e => setNewPrice({...newPrice, supplierId: e.target.value})}
                                            required
                                        >
                                            <option value="">Selecione...</option>
                                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.nomeFantasia}</option>)}
                                        </select>
                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                     <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Preço</label>
                                     <input
                                        type="text"
                                        placeholder="R$ 0,00"
                                        value={priceDisplay}
                                        onChange={handlePriceChange}
                                        className="w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                        required
                                     />
                                </div>
                                <div className="md:col-span-2">
                                     <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Marca</label>
                                     <input
                                        type="text"
                                        value={newPrice.marcaProduto || ''}
                                        onChange={e => setNewPrice({...newPrice, marcaProduto: e.target.value})}
                                        className="w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                        required
                                     />
                                </div>
                                <div className="md:col-span-2">
                                     <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Prazo</label>
                                     <input
                                        type="text"
                                        value={newPrice.prazoEntrega || ''}
                                        onChange={e => setNewPrice({...newPrice, prazoEntrega: e.target.value})}
                                        className="w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                                     />
                                </div>
                                <div className="md:col-span-2 flex items-end">
                                    <button type="submit" className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2.5 rounded-lg text-sm font-medium shadow-sm transition-all active:scale-95">Salvar Preço</button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Prices List Section */}
                    {showPricesForItemId === item.id && (
                        <div className="p-4 bg-gray-50/50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
                            <div className="grid gap-3">
                                {item.prices.map(price => (
                                    <div
                                        key={price.id}
                                        className={`relative flex flex-col md:flex-row md:items-center justify-between p-3 rounded-lg border transition-all ${
                                            item.selectedPriceId === price.id
                                            ? 'bg-green-50 border-green-500 dark:bg-green-900/20 dark:border-green-500/50'
                                            : 'bg-white border-gray-200 dark:bg-gray-800 dark:border-gray-700'
                                        }`}
                                    >
                                        {editingPriceId === price.id ? (
                                            // Edit Price Form - Same layout as Add Price Form
                                            <form onSubmit={(e) => {
                                                e.preventDefault();
                                                if (!editingPrice.supplierId || !editingPrice.preco || !editingPrice.marcaProduto) return;
                                                updatePriceInItem(quote.id, item.id, price.id, {
                                                    supplierId: editingPrice.supplierId,
                                                    preco: Number(editingPrice.preco),
                                                    marcaProduto: editingPrice.marcaProduto,
                                                    quantidadeAtendida: Number(editingPrice.quantidadeAtendida || 1),
                                                    prazoEntrega: editingPrice.prazoEntrega || 'Imediato'
                                                });
                                                setEditingPriceId(null);
                                                setEditingPrice({ quantidadeAtendida: 1, prazoEntrega: 'Imediato' });
                                                setEditingPriceDisplay('');
                                            }} className="w-full grid grid-cols-1 md:grid-cols-12 gap-3 bg-orange-50 dark:bg-orange-900/10 p-3 rounded-lg border border-orange-200 dark:border-orange-900/30">
                                                <div className="col-span-12 md:col-span-3">
                                                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Fornecedor</label>
                                                    <div className="relative">
                                                        <select
                                                            className="appearance-none w-full pl-3 pr-8 py-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                                                            value={editingPrice.supplierId || ''}
                                                            onChange={e => setEditingPrice({...editingPrice, supplierId: e.target.value})}
                                                            required
                                                        >
                                                            <option value="">Selecione...</option>
                                                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.nomeFantasia}</option>)}
                                                        </select>
                                                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                                                    </div>
                                                </div>
                                                <div className="col-span-12 md:col-span-2">
                                                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Preço</label>
                                                    <input
                                                        type="text"
                                                        placeholder="R$ 0,00"
                                                        value={editingPriceDisplay}
                                                        onChange={handleEditPriceChange}
                                                        className="w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                                                        required
                                                    />
                                                </div>
                                                <div className="col-span-12 md:col-span-2">
                                                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Marca</label>
                                                    <input
                                                        type="text"
                                                        value={editingPrice.marcaProduto || ''}
                                                        onChange={e => setEditingPrice({...editingPrice, marcaProduto: e.target.value})}
                                                        className="w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                                                        required
                                                    />
                                                </div>
                                                <div className="col-span-12 md:col-span-2">
                                                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5 block uppercase tracking-wide">Prazo</label>
                                                    <input
                                                        type="text"
                                                        value={editingPrice.prazoEntrega || ''}
                                                        onChange={e => setEditingPrice({...editingPrice, prazoEntrega: e.target.value})}
                                                        className="w-full p-2.5 text-sm border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                                                    />
                                                </div>
                                                <div className="col-span-12 md:col-span-1 flex items-end gap-2">
                                                    <button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2.5 rounded-lg text-sm font-medium shadow-sm transition-all active:scale-95">Salvar</button>
                                                    <button type="button" onClick={() => {
                                                        setEditingPriceId(null);
                                                        setEditingPrice({ quantidadeAtendida: 1, prazoEntrega: 'Imediato' });
                                                        setEditingPriceDisplay('');
                                                    }} className="w-full bg-gray-300 hover:bg-gray-400 text-gray-800 py-2.5 rounded-lg text-sm font-medium shadow-sm transition-all">Cancelar</button>
                                                </div>
                                            </form>
                                        ) : (
                                            <>
                                                <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                                                    <div className="col-span-2 md:col-span-1 font-semibold dark:text-white flex items-center gap-1">
                                                        <Briefcase size={14} className="text-gray-400"/>
                                                        {getSupplierName(price.supplierId)}
                                                    </div>
                                                    <div className="dark:text-gray-300 flex items-center gap-1">
                                                        <Award size={14} className="text-gray-400"/> {price.marcaProduto}
                                                    </div>
                                                    <div className="dark:text-gray-300 flex items-center gap-1">
                                                        <Clock size={14} className="text-gray-400"/> {price.prazoEntrega}
                                                    </div>
                                                    <div className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-1">
                                                        <DollarSign size={16} className="text-gray-400"/> {price.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                                    </div>
                                                </div>

                                                <div className="mt-3 md:mt-0 md:ml-4 flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => {
                                                            setEditingPriceId(price.id);
                                                            setEditingPrice({
                                                                supplierId: price.supplierId,
                                                                preco: price.preco,
                                                                marcaProduto: price.marcaProduto,
                                                                quantidadeAtendida: price.quantidadeAtendida,
                                                                prazoEntrega: price.prazoEntrega
                                                            });
                                                            setEditingPriceDisplay(price.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }));
                                                        }}
                                                        className="text-gray-500 hover:text-orange-600 dark:text-gray-400 dark:hover:text-orange-400 p-1.5 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded transition-colors text-xs"
                                                        title="Editar preço"
                                                    >
                                                        <Pencil size={14} />
                                                    </button>
                                                    <button
                                                        onClick={() => deletePriceFromItem(quote.id, item.id, price.id)}
                                                        className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1.5 rounded transition-colors text-xs"
                                                        title="Deletar preço"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                    {item.selectedPriceId === price.id ? (
                                                        <span className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm font-bold bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">
                                                            <Check size={16} /> Escolhido
                                                        </span>
                                                    ) : (
                                                        <button
                                                            onClick={() => selectPriceForItem(quote.id, item.id, price.id)}
                                                            className="text-gray-500 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-400 text-sm font-medium border border-gray-300 dark:border-gray-600 hover:border-green-500 dark:hover:border-green-500 px-3 py-1 rounded transition-colors"
                                                        >
                                                            Escolher
                                                        </button>
                                                    )}
                                                </div>
                                                {/* Remove Selection Button if selected */}
                                                {item.selectedPriceId === price.id && (
                                                    <button
                                                        onClick={() => selectPriceForItem(quote.id, item.id, null)}
                                                        className="absolute -top-2 -right-2 bg-gray-200 dark:bg-gray-700 rounded-full p-1 text-gray-500 hover:text-red-500"
                                                        title="Cancelar seleção"
                                                    >
                                                        <Trash2 size={12} />
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                     {/* Summary of Selection in collapsed view */}
                    {showPricesForItemId !== item.id && showAddPriceForItemId !== item.id && item.selectedPriceId && (() => {
                        const selected = item.prices.find(p => p.id === item.selectedPriceId);
                        if (!selected) return null;
                        return (
                             <div className="px-4 py-2 bg-green-50 dark:bg-green-900/10 border-t border-green-100 dark:border-green-900/30 flex justify-between items-center text-sm">
                                <span className="text-green-800 dark:text-green-300 flex items-center gap-2">
                                    <Check size={14} />
                                    Escolhido: <span className="font-semibold">{getSupplierName(selected.supplierId)}</span>
                                </span>
                                <span className="font-bold text-green-800 dark:text-green-300">
                                    {selected.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                </span>
                            </div>
                        );
                    })()}
                </div>
            ))
        )}
      </div>
    </div>
  );
};

// Lucide icon helper
function Briefcase(props: any) { return <Truck {...props} /> }

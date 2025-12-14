import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Supplier, Quote, QuoteItem, SupplierPrice, VehicleData, QuoteStatus } from './types';

interface AppContextType {
  suppliers: Supplier[];
  quotes: Quote[];
  darkMode: boolean;
  toggleDarkMode: () => void;
  addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
  deleteSupplier: (id: string) => void;
  addQuote: (veiculo: VehicleData) => void;
  updateQuoteInfo: (id: string, veiculo: VehicleData) => void;
  updateQuoteStatus: (id: string, status: QuoteStatus) => void;
  deleteQuote: (id: string) => void;
  addItemToQuote: (quoteId: string, item: Omit<QuoteItem, 'id' | 'prices'>) => void;
  updateItemInQuote: (quoteId: string, itemId: string, item: Partial<QuoteItem>) => void;
  deleteItemFromQuote: (quoteId: string, itemId: string) => void;
  addPriceToItem: (quoteId: string, itemId: string, price: Omit<SupplierPrice, 'id'>) => void;
  updatePriceInItem: (quoteId: string, itemId: string, priceId: string, price: Partial<SupplierPrice>) => void;
  deletePriceFromItem: (quoteId: string, itemId: string, priceId: string) => void;
  selectPriceForItem: (quoteId: string, itemId: string, priceId: string | null) => void;
  getSupplierName: (id: string) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  // Initial Mock Data
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    { id: '1', nomeFantasia: 'Auto Peças Silva', nomeVendedor: 'João' },
    { id: '2', nomeFantasia: 'Distribuidora Norte', nomeVendedor: 'Maria' },
  ]);

  const [quotes, setQuotes] = useState<Quote[]>([
    {
      id: '1',
      status: 'Nova',
      createdAt: Date.now(),
      veiculo: { modelo: 'Fiat Uno', ano: '2010', motor: '1.0 Fire', obs: 'Urgente' },
      items: []
    }
  ]);

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const addSupplier = (data: Omit<Supplier, 'id'>) => {
    const newSupplier = { ...data, id: crypto.randomUUID() };
    setSuppliers(prev => [...prev, newSupplier]);
  };

  const deleteSupplier = (id: string) => {
    setSuppliers(prev => prev.filter(s => s.id !== id));
  };

  const addQuote = (veiculo: VehicleData) => {
    const newQuote: Quote = {
      id: crypto.randomUUID(),
      status: 'Nova',
      veiculo,
      items: [],
      createdAt: Date.now(),
    };
    setQuotes(prev => [newQuote, ...prev]);
  };

  const updateQuoteInfo = (id: string, veiculo: VehicleData) => {
    setQuotes(prev => prev.map(q => q.id === id ? { ...q, veiculo } : q));
  };

  const updateQuoteStatus = (id: string, status: QuoteStatus) => {
    setQuotes(prev => prev.map(q => q.id === id ? { ...q, status } : q));
  };

  const deleteQuote = (id: string) => {
    setQuotes(prev => prev.filter(q => q.id !== id));
  };

  const addItemToQuote = (quoteId: string, itemData: Omit<QuoteItem, 'id' | 'prices'>) => {
    setQuotes(prev => prev.map(q => {
      if (q.id !== quoteId) return q;
      const newItem: QuoteItem = { ...itemData, id: crypto.randomUUID(), prices: [], selectedPriceId: null };
      return { ...q, items: [...q.items, newItem] };
    }));
  };

  const deleteItemFromQuote = (quoteId: string, itemId: string) => {
    setQuotes(prev => prev.map(q => {
      if (q.id !== quoteId) return q;
      return { ...q, items: q.items.filter(i => i.id !== itemId) };
    }));
  };

  const updateItemInQuote = (quoteId: string, itemId: string, itemData: Partial<QuoteItem>) => {
    setQuotes(prev => prev.map(q => {
      if (q.id !== quoteId) return q;
      return {
        ...q,
        items: q.items.map(i => {
          if (i.id !== itemId) return i;
          return { ...i, ...itemData };
        })
      };
    }));
  };

  const addPriceToItem = (quoteId: string, itemId: string, priceData: Omit<SupplierPrice, 'id'>) => {
    setQuotes(prev => prev.map(q => {
      if (q.id !== quoteId) return q;
      return {
        ...q,
        items: q.items.map(i => {
          if (i.id !== itemId) return i;
          const newPrice: SupplierPrice = { ...priceData, id: crypto.randomUUID() };
          return { ...i, prices: [...i.prices, newPrice] };
        })
      };
    }));
  };

  const updatePriceInItem = (quoteId: string, itemId: string, priceId: string, priceData: Partial<SupplierPrice>) => {
    setQuotes(prev => prev.map(q => {
      if (q.id !== quoteId) return q;
      return {
        ...q,
        items: q.items.map(i => {
          if (i.id !== itemId) return i;
          return {
            ...i,
            prices: i.prices.map(p => {
              if (p.id !== priceId) return p;
              return { ...p, ...priceData };
            })
          };
        })
      };
    }));
  };

  const deletePriceFromItem = (quoteId: string, itemId: string, priceId: string) => {
    setQuotes(prev => prev.map(q => {
      if (q.id !== quoteId) return q;
      return {
        ...q,
        items: q.items.map(i => {
          if (i.id !== itemId) return i;
          return {
            ...i,
            prices: i.prices.filter(p => p.id !== priceId),
            selectedPriceId: i.selectedPriceId === priceId ? null : i.selectedPriceId
          };
        })
      };
    }));
  };

  const selectPriceForItem = (quoteId: string, itemId: string, priceId: string | null) => {
    setQuotes(prev => prev.map(q => {
      if (q.id !== quoteId) return q;
      return {
        ...q,
        items: q.items.map(i => {
          if (i.id !== itemId) return i;
          return { ...i, selectedPriceId: priceId };
        })
      };
    }));
  };

  const getSupplierName = (id: string) => {
    return suppliers.find(s => s.id === id)?.nomeFantasia || 'Desconhecido';
  };

  return (
    <AppContext.Provider value={{
      suppliers, quotes, darkMode, toggleDarkMode,
      addSupplier, deleteSupplier,
      addQuote, updateQuoteInfo, updateQuoteStatus, deleteQuote,
      addItemToQuote, updateItemInQuote, deleteItemFromQuote,
      addPriceToItem, updatePriceInItem, deletePriceFromItem, selectPriceForItem,
      getSupplierName
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

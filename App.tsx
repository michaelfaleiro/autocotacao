import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store';
import { Layout } from './components/Layout';
import { QuoteList } from './components/QuoteList';
import { QuoteDetail } from './components/QuoteDetail';
import { SupplierManager } from './components/SupplierManager';

const App = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<QuoteList />} />
            <Route path="/cotacao/:id" element={<QuoteDetail />} />
            <Route path="/fornecedores" element={<SupplierManager />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
};

export default App;

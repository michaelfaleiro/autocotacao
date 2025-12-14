export interface Supplier {
  id: string;
  nomeFantasia: string;
  nomeVendedor: string;
}

export interface SupplierPrice {
  id: string;
  supplierId: string;
  preco: number;
  marcaProduto: string;
  quantidadeAtendida: number;
  prazoEntrega: string;
}

export interface QuoteItem {
  id: string;
  descricao: string;
  quantidadeSolicitada: number;
  obs: string;
  prices: SupplierPrice[];
  selectedPriceId?: string | null;
}

export type QuoteStatus = 'Nova' | 'Parcial' | 'Finalizada';

export interface VehicleData {
  modelo: string;
  ano: string;
  motor: string;
  obs: string;
}

export interface Quote {
  id: string;
  status: QuoteStatus;
  veiculo: VehicleData;
  items: QuoteItem[];
  createdAt: number; // Timestamp
}

export interface AppState {
  suppliers: Supplier[];
  quotes: Quote[];
  darkMode: boolean;
}

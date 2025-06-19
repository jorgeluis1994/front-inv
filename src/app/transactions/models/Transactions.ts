export interface Transaction {
  id: string;
  date: string;        // o Date si prefieres convertirlo
  type: number;        // puedes hacer un enum si quieres que sea más claro
  productId: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  detail: string;
}


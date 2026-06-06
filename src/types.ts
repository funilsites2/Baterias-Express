export interface OrderData {
  id?: string;
  status?: 'pending' | 'preparing' | 'en_route' | 'arrived' | 'completed';
  location: string;
  partnerLocation?: { lat: number; lng: number };
  batteryType: string;
  batteryAmperage: string;
  priority: string;
  partnerName: string;
  partnerETA: string;
  productSelected: string;
  priceOriginal: number;
  priceDiscount: number;
  customerName: string;
  customerPhone: string;
  customerCar: string;
  paymentMode: 'full_pix' | 'full_card' | 'deposit_delivery';
  paidNowAmount: number;
  remainingDeliveryAmount: number;
}

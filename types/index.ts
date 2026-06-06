export type ShipmentStatus = 'booked' | 'in_transit' | 'delivered' | 'rto' | 'cancelled'
export type PaymentMode = 'prepaid' | 'cod'

export interface Address {
  name: string
  phone: string
  email?: string
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
  country: string
}

export interface Courier {
  id: string
  name: string
  code: string
  logoUrl?: string
  rating: number
}

export interface Dimensions {
  length: number // cm
  width: number // cm
  height: number // cm
}

export interface QuoteRequest {
  originPincode: string
  destinationPincode: string
  weight: number // grams
  dimensions?: Dimensions
  paymentMode: PaymentMode
  declaredValue: number // INR
}

export interface Quote {
  id: string
  courier: Courier
  serviceType: string
  estimatedDays: number
  baseRate: number
  codCharge: number
  fuelSurcharge: number
  totalCharge: number // INR — the number sellers care about
}

export interface BookingDetails {
  quoteId: string
  origin: Address
  destination: Address
  weight: number
  dimensions?: Dimensions
  paymentMode: PaymentMode
  declaredValue: number
  orderReference?: string
}

export interface TrackingEvent {
  timestamp: string
  status: ShipmentStatus
  location: string
  description: string
}

export interface Shipment {
  id: string
  awb: string
  courier: Courier
  status: ShipmentStatus
  origin: Address
  destination: Address
  weight: number
  dimensions?: Dimensions
  paymentMode: PaymentMode
  declaredValue: number
  charge: number
  labelUrl?: string
  orderReference?: string
  createdAt: string
  updatedAt: string
  events: TrackingEvent[]
}

export interface WalletTransaction {
  id: string
  type: 'credit' | 'debit'
  amount: number
  description: string
  balance: number
  createdAt: string
}

export interface Wallet {
  balance: number
  currency: 'INR'
  transactions: WalletTransaction[]
}

export interface User {
  id: string
  name: string
  email: string
  phone: string
  companyName?: string
  gstin?: string
  kycVerified: boolean
  createdAt: string
}

export interface ApiErrorBody {
  message: string
  code?: string
  status: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

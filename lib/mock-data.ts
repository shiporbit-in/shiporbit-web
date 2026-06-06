import type { Courier, Address, Quote, Shipment, Wallet, User } from '@/types'

const couriers: Courier[] = [
  { id: 'dtdc', name: 'DTDC', code: 'DTDC', rating: 4.2 },
  { id: 'delhivery', name: 'Delhivery', code: 'DLVY', rating: 4.5 },
  { id: 'bluedart', name: 'Blue Dart', code: 'BDT', rating: 4.7 },
  { id: 'xpressbees', name: 'XpressBees', code: 'XPB', rating: 4.3 },
  { id: 'ecom', name: 'Ecom Express', code: 'ECM', rating: 4.1 },
]

const [dtdc, delhivery, bluedart, xpressbees, ecom] = couriers as [
  Courier,
  Courier,
  Courier,
  Courier,
  Courier,
]

const mumbai: Address = {
  name: 'Rahul Sharma',
  phone: '9876543210',
  line1: '42 Linking Road, Bandra West',
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400050',
  country: 'India',
}

const bangalore: Address = {
  name: 'Priya Nair',
  phone: '9123456780',
  line1: '7th Block, Koramangala',
  city: 'Bangalore',
  state: 'Karnataka',
  pincode: '560095',
  country: 'India',
}

const delhi: Address = {
  name: 'Amit Kumar',
  phone: '9911223344',
  line1: 'C-14 Sector 18',
  city: 'Noida',
  state: 'Uttar Pradesh',
  pincode: '201301',
  country: 'India',
}

export const mockQuotes: Quote[] = [
  {
    id: 'q-xpb-std',
    courier: xpressbees,
    serviceType: 'Standard',
    estimatedDays: 4,
    baseRate: 45,
    codCharge: 0,
    fuelSurcharge: 7,
    totalCharge: 52,
  },
  {
    id: 'q-dtdc-eco',
    courier: dtdc,
    serviceType: 'Economy',
    estimatedDays: 5,
    baseRate: 38,
    codCharge: 0,
    fuelSurcharge: 6,
    totalCharge: 44,
  },
  {
    id: 'q-dlvy-std',
    courier: delhivery,
    serviceType: 'Standard',
    estimatedDays: 3,
    baseRate: 52,
    codCharge: 0,
    fuelSurcharge: 8,
    totalCharge: 60,
  },
  {
    id: 'q-ecm-std',
    courier: ecom,
    serviceType: 'Standard',
    estimatedDays: 3,
    baseRate: 48,
    codCharge: 0,
    fuelSurcharge: 7,
    totalCharge: 55,
  },
  {
    id: 'q-bdt-exp',
    courier: bluedart,
    serviceType: 'Express',
    estimatedDays: 1,
    baseRate: 120,
    codCharge: 0,
    fuelSurcharge: 18,
    totalCharge: 138,
  },
]

export const mockShipments: Shipment[] = [
  {
    id: 'ship-001',
    awb: 'DLVY9876543210',
    courier: delhivery,
    status: 'delivered',
    origin: mumbai,
    destination: bangalore,
    weight: 500,
    paymentMode: 'prepaid',
    declaredValue: 1200,
    charge: 60,
    createdAt: '2026-05-28T10:30:00Z',
    updatedAt: '2026-06-01T16:00:00Z',
    events: [
      {
        timestamp: '2026-05-28T10:30:00Z',
        status: 'booked',
        location: 'Mumbai',
        description: 'Shipment booked',
      },
      {
        timestamp: '2026-05-29T08:00:00Z',
        status: 'in_transit',
        location: 'Mumbai Hub',
        description: 'Picked up by courier',
      },
      {
        timestamp: '2026-05-30T20:00:00Z',
        status: 'in_transit',
        location: 'Bangalore Hub',
        description: 'Arrived at destination hub',
      },
      {
        timestamp: '2026-06-01T16:00:00Z',
        status: 'delivered',
        location: 'Bangalore',
        description: 'Delivered to recipient',
      },
    ],
  },
  {
    id: 'ship-002',
    awb: 'BDT1122334455',
    courier: bluedart,
    status: 'in_transit',
    origin: mumbai,
    destination: delhi,
    weight: 1200,
    paymentMode: 'prepaid',
    declaredValue: 3500,
    charge: 138,
    createdAt: '2026-06-04T14:00:00Z',
    updatedAt: '2026-06-05T09:00:00Z',
    events: [
      {
        timestamp: '2026-06-04T14:00:00Z',
        status: 'booked',
        location: 'Mumbai',
        description: 'Shipment booked',
      },
      {
        timestamp: '2026-06-05T09:00:00Z',
        status: 'in_transit',
        location: 'Mumbai Hub',
        description: 'In transit to destination',
      },
    ],
  },
  {
    id: 'ship-003',
    awb: 'XPB5566778899',
    courier: xpressbees,
    status: 'booked',
    origin: bangalore,
    destination: delhi,
    weight: 300,
    paymentMode: 'cod',
    declaredValue: 800,
    charge: 82, // 52 + 30 COD charge
    createdAt: '2026-06-06T11:00:00Z',
    updatedAt: '2026-06-06T11:00:00Z',
    events: [
      {
        timestamp: '2026-06-06T11:00:00Z',
        status: 'booked',
        location: 'Bangalore',
        description: 'Shipment booked',
      },
    ],
  },
]

export const mockWallet: Wallet = {
  balance: 2950,
  currency: 'INR',
  transactions: [
    {
      id: 'tx-001',
      type: 'credit',
      amount: 3000,
      description: 'Wallet top-up via UPI',
      balance: 3000,
      createdAt: '2026-05-25T10:00:00Z',
    },
    {
      id: 'tx-002',
      type: 'debit',
      amount: 60,
      description: 'Shipment DLVY9876543210',
      balance: 2940,
      createdAt: '2026-05-28T10:30:00Z',
    },
    {
      id: 'tx-003',
      type: 'debit',
      amount: 138,
      description: 'Shipment BDT1122334455',
      balance: 2802,
      createdAt: '2026-06-04T14:00:00Z',
    },
    {
      id: 'tx-004',
      type: 'debit',
      amount: 82,
      description: 'Shipment XPB5566778899',
      balance: 2720,
      createdAt: '2026-06-06T11:00:00Z',
    },
    {
      id: 'tx-005',
      type: 'credit',
      amount: 230,
      description: 'Weight dispute refund',
      balance: 2950,
      createdAt: '2026-06-06T14:00:00Z',
    },
  ],
}

export const mockUser: User = {
  id: 'user-001',
  name: 'Demo Seller',
  email: 'demo@shiporbit.in',
  phone: '9876543210',
  companyName: 'Demo Store Pvt Ltd',
  gstin: '27AAPFU0939F1ZV',
  kycVerified: true,
  createdAt: '2026-01-15T00:00:00Z',
}

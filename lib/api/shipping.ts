import type { Quote, QuoteRequest, Shipment, BookingDetails } from '@/types'
import { apiGet, apiPost, apiDelete } from '@/lib/api-client'
import { mockQuotes, mockShipments } from '@/lib/mock-data'

const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === 'true'

const COD_CHARGE = 30

export async function getQuotes(request: QuoteRequest): Promise<Quote[]> {
  if (USE_MOCKS) {
    await delay(600)
    return mockQuotes.map((q) =>
      request.paymentMode === 'cod'
        ? { ...q, codCharge: COD_CHARGE, totalCharge: q.totalCharge + COD_CHARGE }
        : q,
    )
  }
  return apiPost<Quote[]>('/quotes', request)
}

export async function getShipments(): Promise<Shipment[]> {
  if (USE_MOCKS) {
    await delay(400)
    return mockShipments
  }
  return apiGet<Shipment[]>('/shipments')
}

export async function getShipmentByAwb(awb: string): Promise<Shipment | null> {
  if (USE_MOCKS) {
    await delay(400)
    return mockShipments.find((s) => s.awb.toLowerCase() === awb.toLowerCase()) ?? null
  }
  return apiGet<Shipment | null>(`/shipments/awb/${awb}`)
}

export async function getShipment(id: string): Promise<Shipment> {
  if (USE_MOCKS) {
    await delay(300)
    const shipment = mockShipments.find((s) => s.id === id)
    if (!shipment) throw new Error(`Shipment ${id} not found`)
    return shipment
  }
  return apiGet<Shipment>(`/shipments/${id}`)
}

export async function bookShipment(details: BookingDetails): Promise<Shipment> {
  if (USE_MOCKS) {
    await delay(800)
    const quote = mockQuotes.find((q) => q.id === details.quoteId)
    if (!quote) throw new Error('Quote not found')
    const now = new Date().toISOString()
    const newShipment: Shipment = {
      id: `ship-${Date.now()}`,
      awb: `${quote.courier.code}${Math.floor(Math.random() * 9_000_000_000 + 1_000_000_000)}`,
      courier: quote.courier,
      status: 'booked',
      origin: details.origin,
      destination: details.destination,
      weight: details.weight,
      dimensions: details.dimensions,
      paymentMode: details.paymentMode,
      declaredValue: details.declaredValue,
      charge: quote.totalCharge,
      orderReference: details.orderReference,
      createdAt: now,
      updatedAt: now,
      events: [
        {
          timestamp: now,
          status: 'booked',
          location: details.origin.city,
          description: 'Shipment booked',
        },
      ],
    }
    return newShipment
  }
  return apiPost<Shipment>('/shipments', details)
}

export async function cancelShipment(id: string): Promise<void> {
  if (USE_MOCKS) {
    await delay(400)
    return
  }
  return apiDelete<void>(`/shipments/${id}`)
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

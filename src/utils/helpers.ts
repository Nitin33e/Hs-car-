import { DEALERSHIP_CONFIG } from '../data/dealershipData';
import { Car } from '../types';

/**
 * Generates direct WhatsApp chat URL with custom encoded message
 */
export function getWhatsAppUrl(message?: string): string {
  const text = message || DEALERSHIP_CONFIG.contact.whatsappDefaultMessage;
  const phone = DEALERSHIP_CONFIG.contact.whatsappRaw;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates car-specific WhatsApp inquiry URL
 */
export function getCarWhatsAppUrl(car: Car): string {
  const message = `Hello HS CARS, I am interested in the ${car.year} ${car.brand} ${car.model} ${car.variant} (${car.priceDisplay}, ${car.kmDrivenDisplay}). Is it still available for inspection at your Jagdalpur showroom?`;
  return getWhatsAppUrl(message);
}

/**
 * Generates test drive WhatsApp booking URL
 */
export function getTestDriveWhatsAppUrl(car?: Car, preferredDate?: string): string {
  const carName = car ? `${car.year} ${car.brand} ${car.model}` : "a used car";
  const dateStr = preferredDate ? ` on ${preferredDate}` : "";
  const message = `Hello HS CARS, I would like to schedule a test drive for ${carName}${dateStr} at your Dalpat Sagar Road showroom. Please let me know the available time slots.`;
  return getWhatsAppUrl(message);
}

/**
 * Format currency in Indian format
 */
export function formatINR(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} Lakh`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

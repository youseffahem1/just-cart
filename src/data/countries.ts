import { CountryInfo, UsdtNetwork } from '../types/store'

export const COUNTRIES: CountryInfo[] = [
  { code: 'US', name: 'United States', flag: '🇺🇸', currencyCode: 'USD', currencySymbol: '$', rateFromUsd: 1 },
  { code: 'NG', name: 'Nigeria', flag: '🇳🇬', currencyCode: 'NGN', currencySymbol: '₦', rateFromUsd: 1550 },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', currencyCode: 'SAR', currencySymbol: 'SAR ', rateFromUsd: 3.75 },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', currencyCode: 'AED', currencySymbol: 'AED ', rateFromUsd: 3.67 },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', currencyCode: 'GBP', currencySymbol: '£', rateFromUsd: 0.79 },
  { code: 'DE', name: 'Germany', flag: '🇩🇪', currencyCode: 'EUR', currencySymbol: '€', rateFromUsd: 0.92 },
  { code: 'FR', name: 'France', flag: '🇫🇷', currencyCode: 'EUR', currencySymbol: '€', rateFromUsd: 0.92 },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', currencyCode: 'CAD', currencySymbol: 'CA$', rateFromUsd: 1.39 },
  { code: 'GH', name: 'Ghana', flag: '🇬🇭', currencyCode: 'GHS', currencySymbol: '₵', rateFromUsd: 15.2 },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', currencyCode: 'KES', currencySymbol: 'KSh ', rateFromUsd: 129 },
  { code: 'ZA', name: 'South Africa', flag: '🇿🇦', currencyCode: 'ZAR', currencySymbol: 'R', rateFromUsd: 18.1 },
  { code: 'EG', name: 'Egypt', flag: '🇪🇬', currencyCode: 'EGP', currencySymbol: 'E£', rateFromUsd: 50 },
  { code: 'KW', name: 'Kuwait', flag: '🇰🇼', currencyCode: 'KWD', currencySymbol: 'KD ', rateFromUsd: 0.31 },
  { code: 'QA', name: 'Qatar', flag: '🇶🇦', currencyCode: 'QAR', currencySymbol: 'QR ', rateFromUsd: 3.64 },
  { code: 'IN', name: 'India', flag: '🇮🇳', currencyCode: 'INR', currencySymbol: '₹', rateFromUsd: 84.5 },
  { code: 'PK', name: 'Pakistan', flag: '🇵🇰', currencyCode: 'PKR', currencySymbol: '₨', rateFromUsd: 278 },
  { code: 'TR', name: 'Turkey', flag: '🇹🇷', currencyCode: 'TRY', currencySymbol: '₺', rateFromUsd: 35 },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', currencyCode: 'BRL', currencySymbol: 'R$', rateFromUsd: 5.8 },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', currencyCode: 'JPY', currencySymbol: '¥', rateFromUsd: 154 },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', currencyCode: 'AUD', currencySymbol: 'A$', rateFromUsd: 1.54 },
]

export const DEFAULT_COUNTRY = COUNTRIES[0]

export function getCountryByCode(code?: string): CountryInfo {
  if (!code) return DEFAULT_COUNTRY
  return COUNTRIES.find((c) => c.code === code) ?? DEFAULT_COUNTRY
}

export const USDT_NETWORKS: {
  id: UsdtNetwork
  label: string
  fee: string
  address: string
}[] = [
  {
    id: 'TRC-20',
    label: 'TRON (TRC-20)',
    fee: 'Low fee (~1 USDT)',
    address: 'TJC9xK4mN7pQ2vR8sW5yB3dF6hG1jL0uS9',
  },
  {
    id: 'ERC-20',
    label: 'Ethereum (ERC-20)',
    fee: 'Standard network fee',
    address: '0x71C9A4E2b8F30D5e9a1B6C24d78F3E0A9c1148eB',
  },
  {
    id: 'BEP-20',
    label: 'BNB Smart Chain (BEP-20)',
    fee: 'Fast (~0.3 USDT)',
    address: '0x94D2B7f1C3e608A2d4F95b12C6a7E0F3b8821cA4',
  },
]

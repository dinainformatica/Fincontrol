import {
    Tag,
    Wallet,
    Coins,
    House,
    ShoppingCart,
    Fuel,
    Zap,
    Wifi,
    Car,
    HeartPulse,
    GraduationCap,
    Utensils,
    Smartphone,
    Briefcase,
    Gift,
    Plane,
    Shirt,
    CreditCard
} from 'lucide-react';

export const CATEGORY_TYPES = [
    {
        value: 'income',
        label: 'Receita'
    },
    {
        value: 'expense',
        label: 'Despesa'
    }
];

export const CATEGORY_COLORS = [
    '#10B981',
    '#14B8A6',
    '#3BB2F6',
    '#8B5CF6',
    '#F59E0B',
    '#F97316',
    '#EC4899',
    '#EF4444',
    '#64748B',
    '#06B6D4',
    '#84CC16',
    '#6366F1'
];

export const CATEGORY_ICONS = {
    tag: Tag,
    wallet: Wallet,
    coins: Coins,
    house: House,
    shoppingCart: ShoppingCart,
    fuel: Fuel,
    zap: Zap,
    wifi: Wifi,
    car: Car,
    heartPulse: HeartPulse,
    graduationCap: GraduationCap,
    utensils: Utensils,
    smartphone: Smartphone,
    briefcase: Briefcase,
    gift: Gift,
    plane: Plane,
    shirt: Shirt,
    creditCard: CreditCard
};

export const DEFAULT_CATEGORY = {
    name: '',
    type: 'expense',
    color: '#10B981',
    icon: 'tag'
};
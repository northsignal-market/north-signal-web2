import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
    title: string;
    description: string;
    icon: LucideIcon;
}

export interface ChartDataPoint {
    month: string;
    roas: number;
    cpa: number;
}
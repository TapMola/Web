export type Theme = 'minimal' | 'natural' | 'contrast' | 'custom';
export interface CustomLink {
    id: string;
    label: string;
    url: string;
}
export interface CardData {
    name: string;
    initials?: string;
    email: string;
    business: string;
    role: string;
    phone: string;
    location: string;
    instagram: string;
    linkedin: string;
    maps: string;
    reviews: string;
    website: string;
    links: CustomLink[];
    theme: Theme;
    logoUrl: string;
}

export type Factoid = {
    id: number;
    title: string;
    description: string;
    status: boolean;
    createdAt?: string;
    updatedAt?: string;
};

export type Page<T> = {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number; // current page index (0-based)
};
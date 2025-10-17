import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../../shared/api';
import type { Item } from '../../types/Item';

const KEYS = {
    all: ['items'] as const,
    byId: (id: number) => ['items', id] as const,
};

export function useItems() {
    return useQuery({
        queryKey: KEYS.all,
        queryFn: async () => {
            const { data } = await api.get<Item[]>('/items');
            return data;
        },
    });
}

export function useItem(id: number) {
    return useQuery({
        queryKey: KEYS.byId(id),
        queryFn: async () => {
            const { data } = await api.get<Item>(`/items/${id}`);
            return data;
        },
        enabled: Number.isFinite(id),
    });
}

export function useCreateItem() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (payload: Omit<Item, 'id' | 'createdAt'>) => {
            const { data } = await api.post<Item>('/items', payload);
            return data;
        },
        onSuccess: () => qc.invalidateQueries({ queryKey: KEYS.all }),
    });
}

export function useUpdateItem(id: number) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (payload: Partial<Item>) => {
            const { data } = await api.put<Item>(`/items/${id}`, payload);
            return data;
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: KEYS.byId(id) });
            qc.invalidateQueries({ queryKey: KEYS.all });
        },
    });
}

export function useDeleteItem() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/items/${id}`);
        },
        onSuccess: () => qc.invalidateQueries({ queryKey: KEYS.all }),
    });
}
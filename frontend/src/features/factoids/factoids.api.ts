import { useMutation, useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { api } from '../../shared/api';
import type { Factoid, Page } from '../../types/Factoid';

const KEYS = {
    list: (page: number, size: number, sort: string) => ['factoids', page, size, sort] as const,
    byId: (id: number) => ['factoid', id] as const,
};

export function useFactoids(page = 0, size = 10, sort = 'title,asc') {
    return useQuery({
        queryKey: KEYS.list(page, size, sort),
        queryFn: async () => {
            const { data } = await api.get<Page<Factoid>>(`/factoids`, { params: { page, size, sort } });
            return data;
        },
        placeholderData: keepPreviousData,
    });
}

export function useFactoid(id: number) {
    return useQuery({
        queryKey: KEYS.byId(id),
        queryFn: async () => {
            const { data } = await api.get<Factoid>(`/factoids/${id}`);
            return data;
        },
        enabled: Number.isFinite(id),
    });
}

export function useCreateFactoid() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (payload: Omit<Factoid, 'id' | 'createdAt' | 'updatedAt'>) => {
            const { data } = await api.post<Factoid>('/factoids', payload);
            return data;
        },
        onSuccess: () => qc.invalidateQueries({ queryKey: ['factoids'] }),
    });
}

export function useUpdateFactoid(id: number) {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (payload: Partial<Factoid>) => {
            const { data } = await api.put<Factoid>(`/factoids/${id}`, payload);
            return data;
        },
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: KEYS.byId(id) });
            qc.invalidateQueries({ queryKey: ['factoids'] });
        },
    });
}

export function useDeleteFactoid() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/factoids/${id}`);
        },
        onSuccess: () => qc.invalidateQueries({ queryKey: ['factoids'] }),
    });
}
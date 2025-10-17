import { Link } from 'react-router-dom';
import { useFactoids, useDeleteFactoid } from '../../features/factoids/factoids.api';
import { useState } from 'react';

export function FactoidsList() {
    const [page, setPage] = useState(0);
    const size = 10; // tweak as needed
    const sort = 'title,asc';
    const { data, isLoading, isError } = useFactoids(page, size, sort);
    const del = useDeleteFactoid();

    if (isLoading) return <p>Loading…</p>;
    if (isError) return <p>Failed to load.</p>;

    const totalPages = data?.totalPages ?? 0;

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-xl">Factoids</h1>
                <Link to="/factoids/new" className="underline">New Factoid</Link>
            </div>

            <table className="min-w-full border">
                <thead>
                <tr>
                    <th className="border p-2 text-left">Title</th>
                    <th className="border p-2 text-left">Status</th>
                    <th className="border p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {data?.content.map(f => (
                    <tr key={f.id}>
                        <td className="border p-2">{f.title}</td>
                        <td className="border p-2">{f.status ? 'Active' : 'Inactive'}</td>
                        <td className="border p-2 text-center">
                            <Link to={`/factoids/${f.id}/edit`} className="mr-2 underline">Edit</Link>
                            <button onClick={() => del.mutate(f.id)} disabled={del.isPending}>
                                {del.isPending ? 'Deleting…' : 'Delete'}
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <div className="mt-4 flex gap-2 items-center">
                <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0}>Prev</button>
                <span>Page {page + 1} / {Math.max(1, totalPages)}</span>
                <button onClick={() => setPage(p => (totalPages ? Math.min(totalPages - 1, p + 1) : p + 1))} disabled={totalPages ? page >= totalPages - 1 : false}>Next</button>
            </div>
        </div>
    );
}
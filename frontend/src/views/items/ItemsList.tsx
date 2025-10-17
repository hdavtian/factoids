import { Link } from 'react-router-dom';
import { useDeleteItem, useItems } from '../../features/items/items.api';

export function ItemsList() {
    const { data, isLoading, isError } = useItems();
    const del = useDeleteItem();

    if (isLoading) return <p>Loading…</p>;
    if (isError) return <p>Failed to load items.</p>;

    return (
        <div>
            <h1 className="text-xl mb-4">Items</h1>
            <table className="min-w-full border">
                <thead>
                <tr>
                    <th className="border p-2 text-left">Name</th>
                    <th className="border p-2 text-left">Price</th>
                    <th className="border p-2">Actions</th>
                </tr>
                </thead>
                <tbody>
                {data?.map((i) => (
                    <tr key={i.id}>
                        <td className="border p-2">{i.name}</td>
                        <td className="border p-2">${i.price.toFixed(2)}</td>
                        <td className="border p-2 text-center">
                            <Link to={`/items/${i.id}/edit`} className="mr-2 underline">Edit</Link>
                            <button onClick={() => del.mutate(i.id)} disabled={del.isPending}>
                                {del.isPending ? 'Deleting…' : 'Delete'}
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
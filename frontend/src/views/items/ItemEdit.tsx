import { useParams, useNavigate } from 'react-router-dom';
import { ItemForm } from './ItemForm';
import type { ItemFormData } from './ItemForm';
import { useItem, useUpdateItem } from '../../features/items/items.api';

export function ItemEdit() {
    const params = useParams();
    const id = Number(params.id);
    const { data } = useItem(id);
    const update = useUpdateItem(id);
    const nav = useNavigate();

    return (
        <div>
            <h1 className="text-xl mb-4">Edit Item</h1>
            {data ? (
                <ItemForm
                    defaultValues={{ name: data.name, description: data.description, price: data.price }}
                    onSubmit={(form: ItemFormData) =>
                        update.mutate(form, { onSuccess: () => nav('/') })
                    }
                    submitting={update.isPending}
                />
            ) : (
                <p>Loading…</p>
            )}
        </div>
    );
}
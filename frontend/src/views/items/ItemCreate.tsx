import { useNavigate } from 'react-router-dom';
import { ItemForm } from './ItemForm';
import type { ItemFormData } from './ItemForm';
import { useCreateItem } from '../../features/items/items.api';

export function ItemCreate() {
    const nav = useNavigate();
    const create = useCreateItem();

    return (
        <div>
            <h1 className="text-xl mb-4">New Item</h1>
            <ItemForm
                onSubmit={(data: ItemFormData) =>
                    create.mutate(data, { onSuccess: () => nav('/') })
                }
                submitting={create.isPending}
            />
        </div>
    );
}
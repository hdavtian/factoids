import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    price: z.coerce.number().nonnegative(),
});

// Input and output types for resolver transforms
type ItemFormInput = z.input<typeof schema>;
export type ItemFormData = z.output<typeof schema>;

export function ItemForm({
                             defaultValues,
                             onSubmit,
                             submitting,
                         }: {
    defaultValues?: Partial<ItemFormInput>;
    onSubmit: (data: ItemFormData) => void;
    submitting?: boolean;
}) {
    const { register, handleSubmit, formState: { errors } } = useForm<ItemFormInput, any, ItemFormData>({
        resolver: zodResolver(schema),
        defaultValues,
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-3">
            <div>
                <label className="block">Name</label>
                <input className="border p-2 w-full" {...register('name')} />
                {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
            </div>
            <div>
                <label className="block">Description</label>
                <textarea className="border p-2 w-full" {...register('description')} />
            </div>
            <div>
                <label className="block">Price</label>
                <input className="border p-2 w-full" type="number" step="0.01" {...register('price')} />
                {errors.price && <p className="text-red-600 text-sm">{errors.price.message}</p>}
            </div>
            <button type="submit" disabled={submitting} className="border px-4 py-2">
                {submitting ? 'Saving…' : 'Save'}
            </button>
        </form>
    );
}
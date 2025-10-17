import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const schema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    status: z.boolean().default(true),
});

// Input and output types for resolver-enabled transforms
type FactoidFormInput = z.input<typeof schema>;
export type FactoidFormData = z.output<typeof schema>;

export function FactoidForm({
                                defaultValues,
                                onSubmit,
                                submitting,
                            }: {
    defaultValues?: Partial<FactoidFormInput>;
    onSubmit: (data: FactoidFormData) => void;
    submitting?: boolean;
}) {
    const { register, handleSubmit, formState: { errors } } = useForm<FactoidFormInput, any, FactoidFormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            status: true,
            ...defaultValues,
        },
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="max-w-md space-y-3">
            <div>
                <label className="block" htmlFor="title">Title</label>
                <input id="title" type="text" className="border p-2 w-full" {...register('title')} />
                {errors.title && <p className="text-red-600 text-sm">{errors.title.message}</p>}
            </div>
            <div>
                <label className="block" htmlFor="description">Description</label>
                <textarea id="description" className="border p-2 w-full" {...register('description')} />
                {errors.description && <p className="text-red-600 text-sm">{errors.description.message}</p>}
            </div>
            <div className="flex items-center gap-2">
                <input id="status" type="checkbox" {...register('status')} />
                <label htmlFor="status">Active</label>
            </div>
            <button type="submit" disabled={submitting} className="border px-4 py-2">
                {submitting ? 'Saving…' : 'Save'}
            </button>
        </form>
    );
}
import { useParams, useNavigate } from 'react-router-dom';
import { FactoidForm } from '../../features/factoids/FactoidForm';
import type { FactoidFormData } from '../../features/factoids/FactoidForm';
import { useFactoid, useUpdateFactoid } from '../../features/factoids/factoids.api';

export function FactoidEdit() {
    const params = useParams();
    const id = Number(params.id);
    const { data } = useFactoid(id);
    const update = useUpdateFactoid(id);
    const nav = useNavigate();

    return (
        <div>
            <h1 className="text-xl mb-4">Edit Factoid</h1>
            {data ? (
                <FactoidForm
                    defaultValues={{ title: data.title, description: data.description, status: data.status }}
                    onSubmit={(form: FactoidFormData) =>
                        update.mutate(form, { onSuccess: () => nav('/factoids') })
                    }
                    submitting={update.isPending}
                />
            ) : (
                <p>Loading…</p>
            )}
        </div>
    );
}
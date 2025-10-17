import { useNavigate } from 'react-router-dom';
import { FactoidForm } from '../../features/factoids/FactoidForm';
import type { FactoidFormData } from '../../features/factoids/FactoidForm';
import { useCreateFactoid } from '../../features/factoids/factoids.api';

export function FactoidCreate() {
    const nav = useNavigate();
    const create = useCreateFactoid();

    return (
        <div>
            <h1 className="text-xl mb-4">New Factoid</h1>
            <FactoidForm
                onSubmit={(form: FactoidFormData) =>
                    create.mutate(form, { onSuccess: () => nav('/factoids') })
                }
                submitting={create.isPending}
            />
        </div>
    );
}
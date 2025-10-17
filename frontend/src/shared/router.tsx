import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import { FactoidsList } from '../features/factoids/FactoidsList';
import { FactoidCreate } from '../views/factoids/FactoidCreate';
import { FactoidEdit } from '../views/factoids/FactoidEdit';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { index: true, element: <FactoidsList /> },
            { path: 'factoids', element: <FactoidsList /> },
            { path: 'factoids/new', element: <FactoidCreate /> },
            { path: 'factoids/:id/edit', element: <FactoidEdit /> },
        ],
    },
]);
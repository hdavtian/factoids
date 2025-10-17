import { Outlet, NavLink } from 'react-router-dom';

export default function App() {
    return (
        <div className="min-h-screen p-6">
            <nav className="mb-6 flex gap-4">
                <NavLink to="/factoids" className={({ isActive }) => isActive ? 'font-bold' : ''}>Factoids</NavLink>
                <NavLink to="/factoids/new" className={({ isActive }) => isActive ? 'font-bold' : ''}>New Factoid</NavLink>
            </nav>
            <Outlet />
        </div>
    );
}
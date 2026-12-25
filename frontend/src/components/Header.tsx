import './Header.css';
import {NavLink} from "react-router";

import {useNavigate} from 'react-router';
import {PanelLeft} from 'lucide-react';

import Button from './Button.tsx';
import {jwtLogout} from '../util/auth';

interface IHeaderProps {
    className?: string;
    sidebarOpen: boolean;
    onToggleSidebar: () => void;
}

export default function Header({sidebarOpen, onToggleSidebar, ...props}: IHeaderProps) {
    const navigate = useNavigate();
    async function logout() {
        await jwtLogout();
        navigate('/login');
    }

  return (
    <header {...props}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '10px' }}>
            <Button
                variant="secondary"
                onClick={onToggleSidebar}
                aria-label={sidebarOpen ? 'Seitenleiste schließen' : 'Seitenleiste öffnen'}
                aria-expanded={sidebarOpen}
                className="inline-flex items-center justify-center h-8 w-8 rounded-md">
                <PanelLeft size={18} aria-hidden="true" />
            </Button>
            <NavLink to="/" className={({isActive}) => { return isActive ? 'text-blue-500' : '' }}>
            <img src="/favicon.svg" alt="Mylist Icon" style={{ width: '24px', height: '24px' }} />
            </NavLink>
            {/* <div style={{marginLeft: '10px'}}>Mylist</div> */}
        </div>
        <ul className="flex gap-10 items-center list-none mr-10">
            <li className="flex items-center gap-3">
                <Button variant="secondary" onClick={logout} className="inline-flex items-center justify-center h-8 p-2 rounded-md"><span>Abmelden</span></Button>
            </li>
        </ul>
    </header>
  );
}

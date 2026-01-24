import { Outlet } from 'react-router-dom';
import MainNav from './MainNav';

function AppLayout() {
  return (
    <div className="h-screen">
      <header className="fixed top-0 left-0 w-full z-10">
        <MainNav />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;

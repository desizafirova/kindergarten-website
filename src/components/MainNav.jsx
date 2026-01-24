import { NavLink } from 'react-router-dom';

function MainNav() {
  return (
    <nav>
      <ul className="flex justify-center gap-8 p-4 bg-yellow-200/50 text-lg font-semibold">
        <li>
          <NavLink to="/homepage" className="hover:text-yellow-500">
            Начало
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className="hover:text-yellow-500">
            За нас
          </NavLink>
        </li>
        <li>
          <NavLink to="/news" className="hover:text-yellow-500">
            Новини
          </NavLink>
        </li>
        <li>
          <NavLink to="/admissions" className="hover:text-yellow-500">
            Прием и Документи
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/groups-and-activities"
            className="hover:text-yellow-500"
          >
            Групи и Дейности
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className="hover:text-yellow-500">
            Контакти
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default MainNav;

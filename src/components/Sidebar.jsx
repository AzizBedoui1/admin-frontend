import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Car, 
  CalendarDays, 
  FileSignature, 
  ChevronLeft, 
  ChevronRight 
} from "lucide-react"; 
import "../styles/Sidebar.css";

const Sidebar = ({ isCollapsed, onToggle }) => {
  const location = useLocation();

  const navItems = [
    { to: "/", label: "Dashboard", icon: <LayoutDashboard size={22} /> },
    { to: "/cars", label: "Cars", icon: <Car size={22} /> },
    { to: "/reservations", label: "Reservations", icon: <CalendarDays size={22} /> },
    { to: "/contracts", label: "Contracts", icon: <FileSignature size={22} /> },
  ];

  return (
    <div className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-header">
        <h3 className={`sidebar-title ${isCollapsed ? "hidden" : ""}`}>
          CarRental Admin
        </h3>

        <button
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`sidebar-link ${
              location.pathname === item.to ? "active" : ""
            }`}
            title={isCollapsed ? item.label : null}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className={`sidebar-label ${isCollapsed ? "hidden" : ""}`}>
              {item.label}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
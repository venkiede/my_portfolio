import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { navigationItems } from "../constants/navigation";

function Navigation({ activeSection = "home" }) {
  return (
    <motion.nav
      className="bottom-navigation"
      aria-label="Primary Portfolio Navigation"
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
    >
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const active = activeSection === item.id;

        return (
          <Link
            to={item.link}
            key={item.id}
            className={`bottom-nav-item ${active ? "nav-active active" : ""}`}
            aria-label={item.name}
            aria-current={active ? "page" : undefined}
            title={item.name}
          >
            <Icon size={22} strokeWidth={2.3} />
            <span className="nav-tooltip">{item.name}</span>
          </Link>
        );
      })}
    </motion.nav>
  );
}

export default Navigation;

import MenuItem from "../atoms/MenuItem";
import MenuSection from "../atoms/MenuSection";
import Typography from "../atoms/Typography";
import Button from "../atoms/Button";
import Icon from "../atoms/Icon";
import { useAuthStore } from "../../store/authStore";
import { useMenuNavigation } from "../../hooks/useMenuNavigation";

interface SidebarMenuProps {
  isCollapsed?: boolean;
  onToggle?: () => void;
}

const SidebarMenu = ({ isCollapsed = false, onToggle }: SidebarMenuProps) => {
  const { user, logout } = useAuthStore();
  const { activeItem, mainMenuItems, settingsItems, handleItemClick } =
    useMenuNavigation();

  const handleLogout = () => {
    logout();
  };

  if (isCollapsed) {
    return (
      <div className="w-16 bg-white shadow-lg h-screen flex flex-col items-center py-6 border-r border-gray-200 fixed">
        {/* Logo colapsado */}
        <div className="text-2xl mb-8 cursor-pointer" onClick={onToggle}>
          🌱
        </div>

        {/* Menú colapsado */}
        <div className="space-y-2 flex-1 w-full px-2 overflow-y-auto">
          {mainMenuItems.map((item) => (
            <div
              key={item.id}
              className={`p-3 rounded-lg cursor-pointer transition-all duration-200 flex justify-center ${
                activeItem === item.id
                  ? "bg-green-100 text-green-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
              onClick={() => handleItemClick(item.id)}
              title={item.label}
            >
              <Icon name={item.icon} size="md" />
            </div>
          ))}
        </div>

        {/* Logout colapsado */}
        <div className="mt-auto pt-4 flex-shrink-0">
          <button
            onClick={handleLogout}
            className="p-3 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
            title="Cerrar Sesión"
          >
            <Icon name="logout" size="md" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-white shadow-lg h-screen flex flex-col border-r border-gray-200 fixed">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🌱</div>
            <Typography variant="h4" className="text-green-600">
              AgroCity
            </Typography>
          </div>
          <button
            onClick={onToggle}
            className="p-1 rounded hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700"
          >
            <Icon name="chevron-left" size="sm" />
          </button>
        </div>

        {user && (
          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <Typography
              variant="body"
              className="font-semibold text-green-800 truncate"
            >
              {user.name}
            </Typography>
            <Typography variant="caption" className="text-green-600">
              {user.role}
            </Typography>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 px-3 overflow-y-auto min-h-0">
        <MenuSection title="Principal">
          {mainMenuItems.map((item) => (
            <MenuItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={activeItem === item.id}
              onClick={() => handleItemClick(item.id)}
            />
          ))}
        </MenuSection>

        <MenuSection title="Configuración">
          {settingsItems.map((item) => (
            <MenuItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={activeItem === item.id}
              onClick={() => handleItemClick(item.id)}
            />
          ))}
        </MenuSection>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200 flex-shrink-0">
        <Button
          variant="outline"
          size="sm"
          className="w-full text-red-600 border-red-200 hover:bg-red-50"
          onClick={handleLogout}
        >
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
};

export default SidebarMenu;

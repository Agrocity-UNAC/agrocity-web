import { useLocation, useNavigate } from "react-router";
import { useEffect, useState } from "react";

interface MenuItem {
  id: string;
  icon: "leaf" | "users" | "chart" | "shield" | "globe" | "heart";
  label: string;
  path: string;
}

export const useMenuNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState<string>("");

  const mainMenuItems: MenuItem[] = [
    {
      id: "dashboard",
      icon: "chart",
      label: "Dashboard",
      path: "/dashboard",
    },
    { id: "plants", icon: "leaf", label: "Plantas", path: "/plants" },
    {
      id: "community",
      icon: "users",
      label: "Comunidad",
      path: "/community",
    },
    {
      id: "marketplace",
      icon: "globe",
      label: "Marketplace",
      path: "/marketplace",
    },
  ];

  const settingsItems: MenuItem[] = [
    { id: "profile", icon: "heart", label: "Mi Perfil", path: "/profile" },
    {
      id: "settings",
      icon: "shield",
      label: "Configuración",
      path: "/settings",
    },
  ];

  useEffect(() => {
    const path = location.pathname;

    // Determinar el item activo basado en la ruta
    if (path === "/dashboard") {
      setActiveItem("dashboard");
    } else if (path.startsWith("/plants")) {
      // Esto incluirá tanto /plants como /plants/:id
      setActiveItem("plants");
    } else if (path.startsWith("/sensors")) {
      setActiveItem("sensors");
    } else if (path.startsWith("/reports")) {
      setActiveItem("reports");
    } else if (path.startsWith("/settings")) {
      setActiveItem("settings");
    } else if (path.startsWith("/profile")) {
      setActiveItem("profile");
    } else {
      setActiveItem("");
    }
  }, [location.pathname]);

  const handleItemClick = (itemId: string) => {
    const allItems = [...mainMenuItems, ...settingsItems];
    const item = allItems.find((i) => i.id === itemId);

    if (item) {
      setActiveItem(itemId);
      navigate(item.path);
    }
  };

  return {
    activeItem,
    mainMenuItems,
    settingsItems,
    handleItemClick,
  };
};

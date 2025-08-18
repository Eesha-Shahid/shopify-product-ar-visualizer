import { Card, Page } from "@shopify/polaris";
import { CustomTabs } from "app/components";
import { useNavigate, useLocation } from "@remix-run/react";
import { TabRoutes } from "app/constants";
import { AppTabs } from "app/constants/enums";
import { capitalize } from "app/utils";

const CustomNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentTab = Object.entries(TabRoutes).find(([_, path]) => location.pathname === path)?.[0] as AppTabs;
  
  const handleTabChange = (value: string | number) => {
    const selectedPath = TabRoutes[value as AppTabs];
    if (selectedPath && selectedPath !== location.pathname) {
      navigate(selectedPath);
    }
  };

  return (
    <Page fullWidth>
      <Card>
        <CustomTabs
          options={Object.values(AppTabs).map((label) => ({
            id: label,
            content: capitalize(label),
          }))}
          currentValue={capitalize(currentTab)}
          onChange={handleTabChange}
        />
      </Card>
    </Page>
  );
};

export default CustomNavbar;
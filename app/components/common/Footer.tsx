import { useRouteLoaderData } from "@remix-run/react";
import { InlineStack, Text } from "@shopify/polaris";
import { IRootData } from "app/models";

const Footer = () => {
  const { generalSettings } = useRouteLoaderData("routes/app") as IRootData;
  if (generalSettings && !generalSettings.displayBranding) return null;

  return (
    <InlineStack align="center" gap="100">
      <Text as="p">Powered by</Text>
      <img
        src="/assets/ShopXRLogo.png"
        alt="ShopXR Logo"
        style={{ height: '20px' }}
      />
    </InlineStack>
  );
};

export default Footer;
import { IRootData } from "app/models";
import { useRouteLoaderData } from "react-router";

const Footer = () => {
  const { generalSettings } = useRouteLoaderData("routes/app") as IRootData;
  if (generalSettings && !generalSettings.displayBranding) return null;

  return (
    <s-stack direction='inline' alignItems="center">
      <s-paragraph>Powered by</s-paragraph>
      <img
        src="/assets/ShopXRLogo.png"
        alt="ShopXR Logo"
        style={{ height: '18px', marginInlineStart: '4px' }}
      />
    </s-stack>
  );
};

export default Footer;
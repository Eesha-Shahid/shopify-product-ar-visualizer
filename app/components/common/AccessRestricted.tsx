import { Card, BlockStack, Link, Text } from "@shopify/polaris";

const AccessRestricted = () => {
  return (
    <Card padding="800">
      <BlockStack gap="400" align="center">
        <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <img
            src="https://img.icons8.com/?size=100&id=119512&format=png&color=000000"
            alt="Access denied icon"
            style={{ width: "120px", height: "120px" }}
          />
        </div>
        <Text variant="headingLg" as="h1" alignment="center">
          Access Restricted
        </Text>
        <BlockStack gap={'200'}>
          <Text as="p" alignment="center">
            This page is inaccessible because your account does not have an active subscription.
          </Text>
          <Text as="p" alignment="center">
            To unlock access and continue using the app, please{' '}
            <Link removeUnderline url="/app/plans">purchase a subscription</Link>.
          </Text>
        </BlockStack>
      </BlockStack>
    </Card>
  );
};

export default AccessRestricted;

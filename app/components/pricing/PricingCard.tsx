import { Badge, Text, Card, BlockStack, InlineStack, Box, ButtonGroup, Button, Divider } from "@shopify/polaris";
import { ToneValue } from "app/constants/enums";

type PricingCardProps = {
  title: string;
  price: string;
  features: string[];
  featuredText?: string;
  button: {
    content: string;
    props: any;
  }
  frequency: string;
}

const PricingCard = ({ 
  title,
  price, 
  features, 
  featuredText, 
  button, 
  frequency 
}: PricingCardProps) => {
  return (
    <div
      style={{
        boxShadow: featuredText ? "0px 0px 15px 4px #CDFEE1" : "none",
        borderRadius: ".75rem",
        position: "relative",
        zIndex: "0",
      }}
    >
      {featuredText ? (
        <div style={{ position: "absolute", top: "-15px", right: "6px", zIndex: "100" }}>
          <Badge size="large" tone={ToneValue.Success}>
            {featuredText}
          </Badge>
        </div>
      ) : null}
      <Card padding="800">
        <BlockStack gap="600">
           <Text as="h3" variant="headingXl">
            {title.toUpperCase()}
          </Text>

          <InlineStack blockAlign="center" gap="300" align="start">
            <Text as="h2" variant="heading2xl">
              {price}
            </Text>
            <BlockStack align="center">
              <Text as="h1" variant="bodySm">USD</Text>
              <Text as="h1" variant="bodySm">/ {frequency}</Text>
            </BlockStack>
          </InlineStack>

          <Box paddingBlock="200">
            <ButtonGroup fullWidth>
              <Button {...button.props}>{button.content}</Button>
            </ButtonGroup>
          </Box>

          <Divider/>

          <Box paddingInline="200">
            <BlockStack gap="400">
              {features?.map((feature, id) => (
                <Text tone="subdued" as="p" variant="bodyMd" key={id}>
                  {feature}
                </Text>
              ))}
            </BlockStack>
          </Box>
        </BlockStack>
      </Card>
    </div>
  )
}

export default PricingCard;

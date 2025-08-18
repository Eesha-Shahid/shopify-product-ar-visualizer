import { useState } from "react";
import { Box, InlineStack, Collapsible, Text, BlockStack } from "@shopify/polaris";
import { ChevronUpIcon, ChevronDownIcon } from '@shopify/polaris-icons';

export interface AccordionProps {
  items: {
    title: string;
    id: number;
    content: React.ReactNode;
  }[];
}

const Accordion = ({ items }: AccordionProps) => {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <BlockStack gap={'600'}>
      {items.map(({ title, id, content }) => {
        const isExpanded = expanded === id;
        return (
          <Box
            borderBlockEndWidth='025'
            borderColor='border'
            background='bg-surface-secondary'
            key={id}
            borderRadius='400'
          >
            <Box 
              borderRadius='300'
              paddingBlock='300' 
              paddingInline='400' 
              background='bg-surface'
            >
              <div
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  return setExpanded((prev) => (id === prev ? null : id));
                }}
              >
                <InlineStack align='space-between' blockAlign='center'>
                  <Text as='p'>
                    {title}
                  </Text>
                  {isExpanded ? (
                    <ChevronUpIcon width='1.5rem' height='1.5rem' />
                  ) : (
                    <ChevronDownIcon width='1.5rem' height='1.5rem' />
                  )}
                </InlineStack>
              </div>
            </Box>
            <Collapsible id={id.toString()} open={isExpanded}>
              <div style={{ borderRadius: '0rem 0rem 1rem 1rem', backgroundColor: '#E2E2E2', padding: '1rem' }}>
                {content}
              </div>
            </Collapsible>
          </Box>
        );
      })}
    </BlockStack>
  );
};

export default Accordion;
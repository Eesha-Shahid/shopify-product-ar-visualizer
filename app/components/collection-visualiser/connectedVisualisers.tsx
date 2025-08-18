import { useCallback, useEffect, useState } from "react";

import { 
  Modal, 
  TitleBar 
} from "@shopify/app-bridge-react";

import { 
  BlockStack, 
  EmptyState, 
  Text, 
  InlineStack, 
  ResourceItem, 
  ResourceList, 
  Thumbnail, 
  Button, 
  Box, 
  Divider, 
  TextField 
} from "@shopify/polaris";

import { SortableList } from "app/components";

// Types
import type { IProductVisualiser } from "app/models";
import { getFileUrl } from "app/utils";

type ConnectedVisualisersProps = {
  connectedVisualisers: IProductVisualiser[];
  visualisers: IProductVisualiser[]
  onSave: (items: IProductVisualiser[]) => void;
  onRemove: (id: string) => void;
  isSubmitting: boolean;
}

const ConnectedVisualisers = ({ 
  connectedVisualisers,
  visualisers,
  onSave,
  onRemove,
  isSubmitting
}: ConnectedVisualisersProps) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<IProductVisualiser[]>([]);

  const [data, setData] = useState<{
    transformedConnectedVisualisers: IProductVisualiser[],
    filteredVisualisers: IProductVisualiser[]
  }>({
    transformedConnectedVisualisers: [],
    filteredVisualisers: []
  });

  const [queryState, setQueryState] = useState<{
    outerQuery: string,
    innerQuery: string,
    placeholder: string,
  }>({
    outerQuery: '',
    innerQuery: '',
    placeholder: 'Search Product Visualisers'
  });

  const [emptyState, setEmptyState] = useState<React.ReactNode | undefined>(undefined)

  const resolveItemIds = (item: IProductVisualiser) => {
    return String(item.id);
  }

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setData(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleQueryChange = useCallback((value: unknown, fieldName: string) => {
    setQueryState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  useEffect(() => {
    if (showModal) {
      setSelectedItems(connectedVisualisers);
    }
  }, [connectedVisualisers, showModal]);

  useEffect(() => {
    if (visualisers && connectedVisualisers) {
      const enriched = connectedVisualisers.map((connected) => {
        const match = visualisers.find((p) => String(p.id) === String(connected.id));
        return {
          ...connected,
          name: match?.name || connected.name || "",
          thumbnail: match?.thumbnailFile || connected.thumbnailFile || "",
        };
      }).filter((visualiser) =>
        visualiser.name.toLowerCase().includes((queryState.outerQuery ?? '').toLowerCase())
      );
      handleChange(enriched, 'transformedConnectedVisualisers');
    }
  }, [visualisers, connectedVisualisers, handleChange, queryState.outerQuery]);

  useEffect(() => {
    if (visualisers) {
      const filteredVisualisers = visualisers.filter(visualiser =>
        queryState.innerQuery.trim() === '' ||
        visualiser.name.toLowerCase().includes(queryState.innerQuery.toLowerCase())
      );
      handleChange(filteredVisualisers, 'filteredVisualisers')
    }
  }, [handleChange, queryState.innerQuery, visualisers])

  useEffect(() => {
    if (data.transformedConnectedVisualisers && data.transformedConnectedVisualisers.length > 0) return setEmptyState(undefined)
    setEmptyState(
      <EmptyState
        heading="No connected visualisers yet!"
        action={{
          content: 'Browse',
          onAction: () => setShowModal(true)
        }}
        image="https://cdn.shopify.com/s/files/1/2376/3301/products/emptystate-files.png"
      >
        <p>
          You can view the list of products and connect.
        </p>
      </EmptyState>
    )
  }, [data.transformedConnectedVisualisers])
  
  return ( 
    <>
    <SortableList 
      draggable
      emptyState={emptyState}
      content={{
        headerTitle: 'Connected Product Visualisers'
      }}
      items={{
        value: data.transformedConnectedVisualisers.map((visualiser) => ({        
          ...visualiser,
          title: visualiser.name ?? "",
          // url: typeof visualiser.thumbnailFile === "string" || visualiser.thumbnailFile == null ? visualiser.thumbnailFile ?? "" : "",
          url: getFileUrl(visualiser.thumbnailFile) as string,
          status: visualiser.status
        })),
        onChange: (items) => handleChange(items as unknown as IProductVisualiser[], 'transformedConnectedVisualisers')
      }}
      query={{
        value: queryState.outerQuery ?? "",
        onChange: (value) => handleQueryChange(value, "outerQuery"),
        placeholder: queryState.placeholder
      }}
      primaryAction={{
        label: 'Browse',
        onAction: () => setShowModal(true)
      }}
      actions={{
        onRemove: ( item ) => { onRemove(String(item.id)) }
      }}
    />
    <Modal
      open={showModal}
      onHide={() => setShowModal(false)}
    >
      <TitleBar title="Connected Product Visualisers" />
      {data.filteredVisualisers && data.filteredVisualisers.length > 0 ? (
        <div style={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <BlockStack gap="400">
              <Box width="70%" paddingInline={'400'} paddingBlockStart={'400'}>
                <TextField
                  label="Search"
                  labelHidden
                  placeholder={queryState.placeholder}
                  value={queryState.innerQuery}
                  onChange={(value: string) => handleQueryChange(value,'innerQuery')}
                  autoComplete="off"
                />
              </Box>
              <ResourceList
                selectable
                resourceName={{ singular: 'product', plural: 'products' }}
                items={data.filteredVisualisers}
                renderItem={(item, _id, index) => {
                  const {id, thumbnailFile, name} = item;

                  return (
                    <ResourceItem
                      id={id.toString()}
                      onClick={()=>{}}
                      accessibilityLabel={`View details for ${name}`}
                    >
                      <InlineStack gap='500' blockAlign='center'>
                        <Thumbnail 
                          size='small' 
                          alt={name}
                          source={getFileUrl(thumbnailFile) as string} />
                        <Text variant="bodyMd" fontWeight="bold" as="h3">
                          {name}
                        </Text>
                      </InlineStack>
                      {index === connectedVisualisers.length - 1 && <Divider />}
                    </ResourceItem>
                  );
                }}
                selectedItems={selectedItems.map((item) => String(item.id))}
                onSelectionChange={(newSelectedItems) => {
                  const data = visualisers
                    .filter((product) => newSelectedItems.includes(product.id.toString()));
                  setSelectedItems(data);
                }}
                resolveItemId={resolveItemIds}
              />
            </BlockStack>
          </div>

          <Box paddingBlockEnd="400" paddingInline="400">
            <InlineStack align="end" gap="400">
              <Button onClick={() => {setShowModal(false)}}>
                Cancel
              </Button>
              <Button
                loading={isSubmitting}
                onClick={async() => {
                  onSave(selectedItems as IProductVisualiser[]);
                  setShowModal(false);
                }}
                variant="primary"
              >
                Save
              </Button>
            </InlineStack>
          </Box>
        </div>
      ) : (
        <EmptyState
          heading="No Product Visualisers yet!"
          image="https://cdn.shopify.com/s/files/1/2376/3301/products/emptystate-files.png"
        >
          <p>
            You need to first create products visualisers to connect to.
          </p>
        </EmptyState>
      )}
    </Modal>
    </>
  )
}

export default ConnectedVisualisers;
import { useCallback, useEffect, useState } from "react";
import { 
  Modal, 
  TitleBar 
} from "@shopify/app-bridge-react";

import { 
  BlockStack, 
  Box, 
  InlineStack, 
  Button, 
  Text, 
  ResourceList, 
  ResourceItem, 
  Thumbnail, 
  Divider, 
  EmptyState, 
  TextField }
from "@shopify/polaris";

import { SortableList } from "app/components";

export type Product = {
  id: string;
  title: string;
  thumbnail: string;
  onlineStorePreviewUrl: string;
  vendor: string;
}

type ConnectedProduct = {
  id: string;
  title?: string;
  thumbnail?: string;
}

type ConnectedProductsProps = {
  connectedProducts: ConnectedProduct[];
  products: Product[];
  onSave: (items: ConnectedProduct[]) => void;
  onRemove: (id: string) => void;
  isSubmitting: boolean;
  queryValue: string | undefined;
  onQueryChange: (value: string) => void;
}

const ConnectedProducts = ({ products, connectedProducts, queryValue, onQueryChange, onSave, isSubmitting, onRemove }: ConnectedProductsProps) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<ConnectedProduct[]>([]);

  const [data, setData] = useState<{
    transformedConnectedProducts: Product[],
    filteredProducts: Product[],
  }>({
    transformedConnectedProducts: [],
    filteredProducts: []
  });

  const [emptyState, setEmptyState] = useState<React.ReactNode | undefined>(undefined)
  const [queryState, setQueryState] = useState<{
    value: string;
    placeholder: string;
  }>({
    value: '',
    placeholder: 'Search Products'
  });

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setData(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const resolveItemIds = (item: Product) => {
    return String(item.id);
  }

  useEffect(() => {
    if (showModal) {
      setSelectedItems(connectedProducts);
    }
  }, [connectedProducts, showModal]);

  useEffect(() => {
    if (products && connectedProducts) {
      const enriched = connectedProducts.map((connected) => {
        const match = products.find((p) => String(p.id) === String(connected.id));
        return {
          id: connected.id,
          title: match?.title || connected.title || "",
          thumbnail: match?.thumbnail || connected.thumbnail || ""
        };
      }).filter((product) =>
        product.title.toLowerCase().includes((queryValue ?? '').toLowerCase())
      );
      handleChange(enriched, 'transformedConnectedProducts');
    }
  }, [products, connectedProducts, handleChange, queryValue]);

  useEffect(() => {
    if (products) {
      const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(queryState.value.toLowerCase())
      );
      handleChange(filteredProducts, 'filteredProducts')
    }
  },[handleChange, products, queryState.value])

  useEffect(() => {
    if (data.transformedConnectedProducts && data.transformedConnectedProducts.length > 0) return setEmptyState(undefined)
    setEmptyState(
      <EmptyState
        heading="No connected Products yet!"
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
  }, [data.transformedConnectedProducts])
  
  return ( 
    <>
    <SortableList 
      emptyState={emptyState}
      content={{
        headerTitle: 'Connected Products'
      }}
      items={{
        value: data.transformedConnectedProducts.map((product) => ({
          ...product,
          title: product.title ?? "",
          url: product.thumbnail ?? ""
        })),
        onChange: (items) => handleChange(items, 'transformedConnectedProducts')
      }}
      query={{
        value: queryValue ?? "",
        onChange: onQueryChange,
        placeholder: 'Search products'
      }}
      primaryAction={{
        label: 'Browse',
        onAction: () => setShowModal(true)
      }}
      actions={{
        onRemove: (item) => { 
          onRemove(String(item.id)) 
        }
      }}
    />
    <Modal
      open={showModal}
      onHide={() => setShowModal(false)}
    >
      <TitleBar title="Connected Products" />
      {data.filteredProducts && data.filteredProducts.length > 0 ? (
       <div style={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <BlockStack gap="400">
            <Box width="70%" paddingInline={'400'} paddingBlockStart={'400'}>
              <TextField
                label="Search"
                labelHidden
                placeholder={queryState.placeholder}
                value={queryState.value}
                onChange={(value: string) => setQueryState(prev => ({ ...prev, value: value }))}
                autoComplete="off"
              />
            </Box>
            <ResourceList
              selectable
              resourceName={{ singular: 'product', plural: 'products' }}
              items={data.filteredProducts}
              renderItem={(item, _id, index) => {
                const {id, thumbnail, title} = item;
                return (
                  <ResourceItem
                    id={id}
                    onClick={()=>{}}
                    accessibilityLabel={`View details for ${title}`}
                  >
                    <InlineStack gap='500' blockAlign='center'>
                      <Thumbnail 
                        size='small' 
                        alt={title}
                        source={(thumbnail && thumbnail.trim() === '') || !thumbnail ? 'https://static.thenounproject.com/png/1211233-200.png' : thumbnail} />
                      <Text variant="bodyMd" fontWeight="bold" as="h3">
                        {title}
                      </Text>
                    </InlineStack>
                    {index === connectedProducts.length - 1 && <Divider />}
                  </ResourceItem>
                );
              }}
              selectedItems={selectedItems.map((item) => item.id)}
              onSelectionChange={(newSelectedItems) => {
                const data = products
                  .filter((product) => newSelectedItems.includes(product.id))
                  .map((product) => ({
                    id: product.id,
                    title: product.title,
                    thumbnail: product.thumbnail
                  }))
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
                onSave(selectedItems as ConnectedProduct[]);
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
          heading="No Products yet!"
          image="https://cdn.shopify.com/s/files/1/2376/3301/products/emptystate-files.png"
        >
          <p>
            You need to first add products to the store to connect to.
          </p>
        </EmptyState>
      )}
    </Modal>
    </>
  )
}

export default ConnectedProducts;
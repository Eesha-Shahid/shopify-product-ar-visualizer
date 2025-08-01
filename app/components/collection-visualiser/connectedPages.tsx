import { useCallback, useEffect, useState } from "react";
import { BlockStack, Box, Button, Divider,Text, EmptyState, InlineStack, ResourceItem, ResourceList, TextField, Thumbnail, Badge } from "@shopify/polaris";
import { SortableList } from "..";
import type { Product } from "../product-visualiser/ConnectedProducts";
import { Modal, TitleBar } from "@shopify/app-bridge-react";
import { capitalize } from "app/utils";
import { ToneValue } from "app/constants/enums";

export interface PageItem extends Omit<Product, 
  'id' | 'thumbnail' | 'onlineStorePreviewUrl' | 'vendor'> {
  id: number,
  thumbnail?: string;
  disabled?: boolean;
  type: 'standalone' | 'product'
};

type ConnectedPagesProps = {
  connectedPages: PageItem[];
  pages: PageItem[];
  action: {
    onRemove: (id: number) => void;
    onSave: (items: PageItem[]) => void;
  }
  query: {
    value: string | undefined;
    onChange: (value: string) => void;
  }
  isSubmitting: boolean;
}

const ConnectedPages = ({ pages, connectedPages, query, action, isSubmitting}: ConnectedPagesProps) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<PageItem[]>([]);
  // const [selectAll, setSelectAll] = useState<boolean>();
  const resourceName = {
    singular: 'page',
    plural: 'pages'
  }

  const [data, setData] = useState<{
    transformedConnectedPages: PageItem[],
    filteredPages: PageItem[]
  }>({
    transformedConnectedPages: [],
    filteredPages: []
  });

  const [emptyState, setEmptyState] = useState<React.ReactNode | undefined>(undefined)
  const [queryState, setQueryState] = useState<{
    value: string;
    placeholder: string;
  }>({
    value: '',
    placeholder: `Search ${capitalize(resourceName.plural)}`
  });

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setData(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const resolveItemIds = (item: PageItem) => {
    return String(item.id);
  }

  useEffect(() => {
    if (showModal) {
      setSelectedItems(connectedPages);
      // setSelectAll(pages.filter(page => !page.disabled).length === connectedPages.length)
    }
  }, [connectedPages, showModal]);

  useEffect(() => {
    if (pages && connectedPages) {
      const enriched = connectedPages.map((connected) => {
        const match = pages.find((p) => String(p.id) === String(connected.id));
        return {
          id: connected.id,
          title: match?.title || connected.title || "",
          thumbnail: match?.thumbnail || connected.thumbnail || "",
          type: match?.type || connected.type || ""
        };
      }).filter((product) =>
        product.title.toLowerCase().includes((query.value ?? '').toLowerCase())
      );
      handleChange(enriched, 'transformedConnectedPages');
    }
  }, [pages, connectedPages, handleChange, query.value]);

  useEffect(() => {
    if (pages) {
      const filteredPages = pages.filter((page) =>
        page.title.toLowerCase().includes(queryState.value.toLowerCase())
      );
      handleChange(filteredPages, 'filteredPages')
    }
  },[handleChange, pages, queryState.value])

  useEffect(() => {
    if (data.transformedConnectedPages && data.transformedConnectedPages.length > 0) return setEmptyState(undefined)
    setEmptyState(
      <EmptyState
        heading={`No connected ${capitalize(resourceName.plural)} yet!`}
        action={{
          content: 'Browse',
          onAction: () => setShowModal(true)
        }}
        image="https://cdn.shopify.com/s/files/1/2376/3301/products/emptystate-files.png"
      >
        <p>
          You can view the list of pages and connect.
        </p>
      </EmptyState>
    )
  }, [data.transformedConnectedPages])

  return (
    <>
      <SortableList 
        emptyState={emptyState}
        content={{
          headerTitle: `Connected ${capitalize(resourceName.plural)}`
        }}
        items={{
          value: data.transformedConnectedPages.map((page) => ({
            ...page,
            title: page.title ?? "",
            url: page.thumbnail ?? "",
            status: page.type
          })),
          onChange: (items) => handleChange(items, 'transformedConnectedPages')
        }}
        query={{
          value: query.value ?? "",
          onChange: query.onChange,
          placeholder: `Search ${capitalize(resourceName.plural)}`
        }}
        primaryAction={{
          label: 'Browse',
          onAction: () => setShowModal(true)
        }}
        actions={{
          onRemove: (item) => action.onRemove(Number(item.id))
        }}
      />
      <Modal
        open={showModal}
        onHide={() => setShowModal(false)}
      >
        <TitleBar title={`Connected ${capitalize(resourceName.plural)}`} />
        {data.filteredPages && data.filteredPages.length > 0 ? (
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
                resourceName={resourceName}
                items={data.filteredPages}
                renderItem={(item, _id, index) => {
                  const {id, thumbnail, title, disabled, type } = item;
                  return (
                    <ResourceItem
                      id={id.toString()}
                      onClick={()=>{}}
                      disabled={disabled}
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
                        <Badge tone={ToneValue.Info}>{capitalize(type)}</Badge>
                      </InlineStack>
                      {index === connectedPages.length && <Divider />}
                    </ResourceItem>
                  );
                }}
                selectedItems={selectedItems.map((item) => item.id.toString())}
                onSelectionChange={(newSelectedItems) => {
                  console.log({ newSelectedItems })
                  if (newSelectedItems === 'All') return null
                  // if (newSelectedItems.length === pages.length) {
                  //   console.log("newSelectedItems.length === pages.length: ", newSelectedItems.length === pages.length)
                  //   console.log({ selectAll })
                  //   if (selectAll) {
                  //     setSelectedItems([] as PageItem[])
                  //   }
                  //   setSelectAll(!selectAll)
                  // }
                  const selectedIds = newSelectedItems.map(String);
                  const data = pages
                    .filter((page) => selectedIds.includes(String(page.id)) && !page.disabled)
                    .map((page) => ({
                      id: page.id,
                      title: page.title,
                      thumbnail: page.thumbnail,
                      disabled: page.disabled,
                      type: page.type,
                    }));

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
                  action.onSave(selectedItems as PageItem[]);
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
            heading={`No ${capitalize(resourceName.plural)} yet!`}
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

export default ConnectedPages;
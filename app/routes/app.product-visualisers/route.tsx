import type {
  IndexFiltersProps,
  TabProps} from "@shopify/polaris";
import {
  Page,
  IndexFilters,
  IndexTable,
  Card,
  useBreakpoints,
  useSetIndexFiltersMode,
  TextField,
  useIndexResourceState,
  Text,
  Badge,
  Link,
  Box
} from "@shopify/polaris";
import { useCallback, useMemo, useState } from "react";
import { useLoaderData, useNavigate, useRouteLoaderData } from "@remix-run/react";
import { capitalize, disambiguateLabel, getAllowedVisualiserCounts, getToneForLabel, isEmpty } from "app/utils";
import { SORT_OPTIONS, sortLabels, tableLabels } from "app/constants";
import { FilterKeys, ToneValue } from "app/constants/enums";
import { CustomModal, InlineBanner } from "app/components";
import { fetchProductVisualisers } from "app/api";
import type { IProductVisualiser, Tone } from "../../models";
import type { RootData } from "../app";

export async function loader() {
  const visualisersData = await fetchProductVisualisers();
  return Response.json({
    visualisersData,
  });
}

export default function ProductVisualisersList() {
  const navigate = useNavigate();
  const { currentPlan } = useRouteLoaderData("routes/app") as RootData;
  const { visualisersData } = useLoaderData<{ visualisersData: IProductVisualiser[] }>();

  // State management
  const [selected, setSelected] = useState(0);
  const [sortSelected, setSortSelected] = useState(['name asc']);
  const {mode, setMode} = useSetIndexFiltersMode();
  const [queryValue, setQueryValue] = useState('');

  // For filters
  const [filterValue, setFilterValue] = useState<{
    name: string;
    status?: string;
  }>({
    name: '',
    status: undefined,
  });

  const [modal, setModal] = useState<{
    isOpen: boolean;
  }>({
    isOpen: false
  });

  const handleModalChange = useCallback((value: unknown, fieldName: string) => {
    setModal(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleFilterChange = useCallback((value: unknown, fieldName: string) => {
    setFilterValue(prev => {
      if (!prev) return prev;
      return { ...prev, [fieldName]: value } as IProductVisualiser;
    });
  }, []);

  const appliedFilters: IndexFiltersProps['appliedFilters'] = useMemo(() => {
    const filters = [];

    if (!isEmpty(filterValue.name)) {
      filters.push({
        key: FilterKeys.NAME,
        label: disambiguateLabel(FilterKeys.NAME, filterValue.name),
        onRemove: () => handleFilterChange('', FilterKeys.NAME),
      });
    }

    return filters;
  }, [filterValue, handleFilterChange]);

  // Filter definitions
  const filters = useMemo(() => [
    {
      key: FilterKeys.NAME,
      label: 'Name',
      filter: (
        <TextField
          label="Name"
          value={filterValue.name}
          onChange={(value) => handleFilterChange(value, FilterKeys.NAME)}
          autoComplete="off"
          labelHidden
        />
      ),
      shortcut: true,
    }
  ], [filterValue, handleFilterChange]);

  // Tabs Options
  const itemStrings = Object.values(tableLabels).map(option => capitalize(option.label))

  const tabs: TabProps[] = useMemo(() => 
    itemStrings.map((item, index) => ({
      content: item,
      index,
      onAction: () => {},
      id: `${item}-${index}`,
      isLocked: index === 0,
    }))
  , [itemStrings]);

  const filteredData = useMemo(() => {
    return visualisersData && visualisersData.filter(item => {
      // Filter by search query
      if (queryValue && !item.name.toLowerCase().includes(queryValue.toLowerCase())) {
        return false;
      }
      
      // Filter by name
      if (filterValue.name && !item.name.toLowerCase().includes(filterValue.name.toLowerCase())) {
        return false;
      }
    
      // Filter by tab selection (status)
      if (selected > 0) {
        const statusFilter = itemStrings[selected].toLowerCase();
        if (statusFilter !== 'all' && item.status !== statusFilter) {
          return false;
        }
      }
      
      return true;
    });
  }, [visualisersData, queryValue, filterValue, selected, itemStrings]);

  const sortedData = useMemo(() => {
    if (filteredData) {
      const sortOption = sortSelected[0];
      
      return [...filteredData].sort((a, b) => {
        if (sortOption === SORT_OPTIONS.NAME_ASC) {
          return a.name.localeCompare(b.name);
        } else if (sortOption === SORT_OPTIONS.NAME_DESC) {
          return b.name.localeCompare(a.name);
        }
        return 0;
      });
    }
  }, [filteredData, sortSelected]);

  const {selectedResources, allResourcesSelected, handleSelectionChange} = 
  useIndexResourceState((sortedData && sortedData.map(item => ({ ...item }))) || []);

  // Create table rows
  const rowMarkup = useMemo(() => 
    sortedData?.map(({ id, name, status, connectedProducts }, index) => (
      <IndexTable.Row
        id={String(id)}
        key={id}
        selected={selectedResources.includes(String(id))}
        position={index}
      >
        <IndexTable.Cell>
          <Link
            dataPrimaryLink
            url={'/app/visualisers/' + id}
            monochrome
            removeUnderline
            accessibilityLabel={`View ${name} details`}
          >
            <Text variant="bodyMd" fontWeight="bold" as="span">
              {name}
            </Text>
          </Link>
        </IndexTable.Cell>
        <IndexTable.Cell><Badge tone={getToneForLabel(status as string) as Tone ?? 'info'}>{capitalize(status as string)}</Badge></IndexTable.Cell>
        <IndexTable.Cell>{connectedProducts.length}</IndexTable.Cell>
      </IndexTable.Row>
    ))
  , [sortedData, selectedResources]);

  const actions = {
    primary: {
      content: 'Create New Product Visualiser',
      accessibilityLabel: 'Create New Product Visualiser action label',
      onAction: () => {
        const visualiserLimit = currentPlan
          ? getAllowedVisualiserCounts(currentPlan)
          : 1;
        // if (visualiserLimit && visualiserLimit !== -1 && visualisersData.length >= visualiserLimit) {
        //   handleModalChange(true, 'isOpen');
        //   return;
        // }
        navigate('/app/create-visualiser');
      }
    },
    cancel: { 
      onAction: () => {}, 
      disabled: false, 
      loading: false 
    }
  }

  const renderModal = () => {
    return (
      <CustomModal
        content={{
          title: 'Maximum Visualisers Limit Reached',
        }}
        modal={{
          open: modal.isOpen,
          setModal: () => handleModalChange(false, 'isOpen'),
        }}
      >
        <Box paddingInline="400" paddingBlockStart="400">
          <InlineBanner
            message={`You have reached the limit of product visualisers for your current plan.`}
            tone={ToneValue.Critical}
          >
            <Text variant="bodyMd" as="p">
              If you need more visualisers, please consider {''}
              <Link 
                removeUnderline 
                url="/app/plans">upgrading your plan
              </Link>.
            </Text>
          </InlineBanner>
        </Box>
      </CustomModal>
    )
  }

  const renderTable = () => {
    return (
      <Card>
        <IndexFilters
          sortOptions={sortLabels}
          sortSelected={sortSelected}
          queryValue={queryValue}
          queryPlaceholder="Searching in all"
          onQueryChange={(value: string) => setQueryValue(value)}
          onQueryClear={() => setQueryValue('')}
          onSort={setSortSelected}
          cancelAction={actions.cancel}
          tabs={tabs}
          selected={selected}
          onSelect={setSelected}
          filters={filters}
          appliedFilters={appliedFilters}
          onClearAll={() => handleFilterChange('', 'name')}
          mode={mode}
          setMode={setMode}
        />
        <IndexTable
          // eslint-disable-next-line react-hooks/rules-of-hooks
          condensed={useBreakpoints().smDown}
          resourceName={{
            singular: 'product visualiser',
            plural: 'product visualisers',
          }}
          itemCount={visualisersData.length}
          selectedItemsCount={
            allResourcesSelected ? 'All' : selectedResources.length
          }
          onSelectionChange={handleSelectionChange}
          headings={[
            {title: 'Name'},
            {title: 'Status'},
            {title: 'Linked Products'},
          ]}
          pagination={{
            label: `${filteredData.length} of ${filteredData.length} visualisers` ,
          }}
        >
          {rowMarkup}
        </IndexTable>
      </Card>
    )
  }

  return (
    <Page 
      fullWidth
      title="3D & AR Product Visualisers" 
      primaryAction={actions.primary}>
      {renderModal()}
      {renderTable()}
    </Page>
  );
}
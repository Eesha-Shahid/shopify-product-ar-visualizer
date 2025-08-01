import { Badge, Card, IndexFilters, IndexTable, Link, Page, Text, TextField, useBreakpoints, useIndexResourceState, useSetIndexFiltersMode } from "@shopify/polaris";
import { SORT_OPTIONS, sortLabels, tableLabels } from "app/constants";
import { FilterKeys } from "app/constants/enums";
import { getAllCollectionVisualisers } from "app/api";
import { capitalize, disambiguateLabel, getToneForLabel, isEmpty } from "app/utils";
import { useCallback, useMemo, useState } from "react";
import { useLoaderData } from "@remix-run/react";
import type { IndexFiltersProps, TabProps} from "@shopify/polaris";
import type { ICollectionVisualiser, IProductVisualiser, Tone } from "app/models";

export async function loader() {
  const visualisersData = await getAllCollectionVisualisers();
  return Response.json({ visualisersData });
}

export default function CollectionVisualisersRoute() {
  const { visualisersData } = useLoaderData<{ visualisersData: ICollectionVisualiser[] }>();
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

  const rowMarkup = useMemo(() => 
    sortedData?.map(({ id, name, status, productVisualisers }, index) => (
      <IndexTable.Row
        id={String(id)}
        key={id}
        selected={selectedResources.includes(String(id))}
        position={index}
      >
        <IndexTable.Cell>
          <Link
            dataPrimaryLink
            url={'/app/collection-visualiser/' + id}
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
        <IndexTable.Cell>{productVisualisers.length}</IndexTable.Cell>
      </IndexTable.Row>
    ))
  , [sortedData, selectedResources]);

  const actions = {
    primary: {
      content: 'Create New Collection Visualiser',
      accessibilityLabel: 'Create New Collection Visualiser action label',
      url: '/app/create-collection-visualiser',
    },
    cancel: { 
      onAction: () => {}, 
      disabled: false, 
      loading: false 
    }
  }

  const renderFilters = () => {
    return (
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
    );
  }

  const renderTable = () => {
    return (
      <IndexTable
        // eslint-disable-next-line react-hooks/rules-of-hooks
        condensed={useBreakpoints().smDown}
        resourceName={{
          singular: 'collection visualiser',
          plural: 'collection visualisers',
        }}
        itemCount={visualisersData.length}
        selectedItemsCount={
          allResourcesSelected ? 'All' : selectedResources.length
        }
        onSelectionChange={handleSelectionChange}
        headings={[
          {title: 'Name'},
          {title: 'Status'},
          {title: 'Linked Product Visualisers'},
        ]}
      >
        {rowMarkup}
      </IndexTable>
    )
  }

  return (
    <Page 
      fullWidth
      title="3D & AR Collection Visualisers" 
      primaryAction={actions.primary}>
        <Card>
          {renderFilters()}
          {renderTable()}
        </Card>
    </Page>
  );
}
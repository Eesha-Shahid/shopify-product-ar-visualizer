import type { IconSource} from "@shopify/polaris";
import { BlockStack, Box, Button, Card, Divider, InlineError, InlineGrid, InlineStack, ResourceItem, ResourceList, Text, TextField, Thumbnail } from "@shopify/polaris";
import { DragHandleIcon, EditIcon, PlusCircleIcon, XIcon } from "@shopify/polaris-icons";
import type { Variant } from "app/models";
import React, { useEffect, useState } from "react";
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { restrictToVerticalAxis, restrictToParentElement } from "@dnd-kit/modifiers";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { IconSection } from "./IconSection";
import { AcceptedFileType, ToneValue } from "app/constants/enums";
import CustomDropZone from "../CustomDropzone";
import { CustomModal } from "..";

export type VariantError = {
  field: string
  error: string
  index: number
}

export interface VariantsListProps {
  variants: Variant[];
  setVariants: (variants: Variant[]) => void;
  error?: VariantError;
}

type ListItemAction = {
  icon: IconSource;
  label: string;
  triggerClick: (e?: unknown) => void
};

const Error = ({ error }: { error: string | undefined }) => {
  if (!error) return null;
  return (
    <InlineError message={error} fieldID={""} />
  )
}

const ActiveItem = ({ 
  item,
  onChange,
  onClose,
  error
}:{ 
  item: Variant, 
  onChange: (value: unknown, field: keyof Variant) => void
  onClose: (value: boolean) => void;
  error: VariantError
}) => {
  return (
   <BlockStack gap="1000">
      <InlineStack align="space-between">
        <BlockStack>
          <TextField
            label="Name"
            size="medium"
            value={item.name}
            autoComplete="off"
            onChange={(value) => onChange(value, "name")}
          />
          {error && error.field === 'name' && <Error error={error.error} />}
        </BlockStack>
        <InlineStack gap="200">
          <Button
            icon={XIcon}
            variant="plain"
            onClick={() => {
              onClose(true)
            }}
          />
        </InlineStack>
      </InlineStack>
      <BlockStack>
        <CustomDropZone
          label="Media: GLB File"
          title="Upload New"
          subtitle="Accepts .glb, .gltf"
          acceptedTypes={[
            AcceptedFileType.GLB,
            AcceptedFileType.GLTF,
          ]}
          onChange={(file) => onChange(file, "glbFile")}
          value={item.glbFile as File}
        />
        {error && error.field === 'glbFile' && <Error error={error.error} />}
      </BlockStack>
      <BlockStack gap="200">
        <CustomDropZone 
          label="Media: USDZ File (Optional)" 
          title="Upload New" 
          subtitle="Accepts .usdz" 
          acceptedTypes={[AcceptedFileType.USDZ]}
          onChange={(file) => onChange(file, "usdzFile")}
          value={item.usdzFile as File}
        />
        <Text as="span" variant="bodySm" tone="subdued">
          For a more consistent and high-quality augmented reality experience on Apple devices, 
          you may upload your own USDZ file. If not provided, a USDZ version will be automatically generated from your 3D model.
        </Text>
      </BlockStack>
      <IconSection
        value={{
          hexColourCode: item.iconColour,
          iconUrl: item.iconUrl
        }}
        onChange={{
          hexColourCode: (value) => onChange(value, "iconColour"),
          iconUrl:(value) => onChange(value, "iconUrl")
        }}
      />
   </BlockStack> 
  )
}

const InactiveItem = ({ 
  item, 
  index, 
  dragProps, 
  actions
}: { 
    item: Variant, 
    index: number, 
    dragProps: { attributes: any, listeners: any }, 
    actions: ListItemAction[] 
  }) => {
  const src = item.iconUrl instanceof File ? window.URL.createObjectURL(item.iconUrl) : item.iconUrl
  return (
    <InlineGrid columns="1fr auto">
      <InlineStack gap='500' blockAlign='center'>
        <div
          {...dragProps.attributes}
          {...dragProps.listeners}
          onClick={(e) => e.stopPropagation()}
          className={'opacity-60 hover:opacity-100'}
          style={{ touchAction: 'none' }}
        >
          <DragHandleIcon width='20' height='20' />
        </div>
        <Text as="span" variant="bodyMd" fontWeight="semibold">
          {index+1}.
        </Text>
        {item.iconUrl ?
          <Thumbnail 
            size='small' 
            alt={item.name}
            source={src as string} 
          />
        : item.iconColour && (
          <div 
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '4px',
              backgroundColor: item.iconColour,
              border: '1px solid #ccc',
            }} 
          />
        )}
        <Text variant='bodyMd' as='h3'>
          {item.name}
        </Text>
      </InlineStack>
      {actions && actions.length > 0 && (
        <InlineStack gap="200" blockAlign='center'>
          {actions.map(({ icon: Icon, label, triggerClick }, idx) => (
            <Button
              key={idx}
              icon={Icon}
              onClick={() => triggerClick?.({ stopPropagation: () => {} })}
              variant="plain"
              accessibilityLabel={label}
            />
          ))}
        </InlineStack>
      )}
    </InlineGrid>
  )
}

const VariantItem = ({ 
  index, 
  totalItems,
  variant,
  mode,
  active,
  setConfirmationModal,
  error
}:{
  index: number, 
  totalItems: number,
  variant: {
    value: Variant,
    onDelete: (id: number | null) => void,
  },
  mode: {
    value: string,
    onChange: (mode: 'edit' | 'create' | 'none') => void,
  }
  active: {
    value: Variant | null,
    onChange: (id: number | null) => void,
    onValueChange: (value: unknown, field: keyof Variant) => void 
  },
  setConfirmationModal: (value: boolean) => void,
  error: VariantError
}) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: variant.value.id
  });
  const style: React.CSSProperties = {
    ...(transform
      ? {
          transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
          transition
        }
      : {}),
    zIndex: isDragging ? 1000 : 0,
    position: 'relative'
  };

  const isActive = active.value && active.value.id === variant.value.id
  const isInactive = !isActive || (mode.value === 'none' && totalItems >= 1);
  const render = (mode.value === 'edit' && isActive) || isInactive;

  if (!render) return;
  
  return (
    <div ref={setNodeRef} style={style}>
      { Number(index) > 0 && <Divider/> }
      <ResourceItem
        id={String(variant.value.id)}
        accessibilityLabel={`View details for ${variant.value.name}`}
        onClick={() => {}}
      >
        {mode.value === 'edit' && isActive
          ? <div onClick={(e) => e.stopPropagation()}>
              <ActiveItem 
                item={active.value as Variant} 
                onChange={(value: unknown, field: keyof Variant) => {
                  active.onValueChange(value, field)
                }}
                onClose={(value: boolean) => value ? mode.onChange('none') : null}
                error={error}
              />
            </div>
          : isInactive && <InactiveItem 
              item={variant.value} 
              index={index} 
              actions={[
                {
                  label: 'Edit',
                  icon: EditIcon,
                  triggerClick: (e: any) =>  {
                    e.stopPropagation()
                    mode.onChange('edit')
                    active.onChange(variant.value.id)
                  }
                },
                {
                  label: 'Remove',
                  icon: XIcon,
                  triggerClick: (e: any) => {
                    e.stopPropagation()
                    setConfirmationModal(true)
                    variant.onDelete(variant.value.id)
                  }
                }
              ]}
              dragProps={{ attributes, listeners }}
            />}   
      </ResourceItem>
    </div>
  )
}

export const VariantsList = ({ variants, setVariants, error }: VariantsListProps) => {
  const [transformedVariants, setTransformedVariants] = useState<(Variant)[]>([]);
  const [mode, setMode] = useState<'edit' | 'create' | 'none'>();
  const [active, setActive] = useState<Variant | null>(null);
  const [confirmationModal, setConfirmationModal] = useState<boolean>(false);
  const [variantToDelete, setVariantToDelete] = useState<number | null>(null);

  useEffect(() => {
    console.log({ variants })
  },[variants])

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  const handleRemoveVariant = (id: number | null) => {
    if (id === null) return;
    const updated = [...transformedVariants];
    const index = updated.findIndex((variant) => variant.id === id);

    if (index !== -1) {
      updated.splice(index, 1);
      setVariants(updated);
    }
  };

  const handleVariantChange = (variant: Variant | null) => {  
    const data = variant || active;
    if (!data) {
      return;
    }

    const updated = [...transformedVariants];
    const index = updated.findIndex((v) => v.id === data.id);

    if (index !== -1) {
      updated[index] = { ...updated[index], ...data };
    } else {
      updated.push(data);
    }
    setVariants(updated as Variant[]);
  };


  const handleSetActive = (id: number | null) => {
    const item = variants.find((variant) => variant.id === id) ?? null;
    setActive(item);
  };

  const handleActiveChange = (value: unknown, fieldName: keyof Variant) => {
    setActive(prev => {
      if (!prev) return null;
      const updated = { ...prev, [fieldName]: value } as Variant;
      handleVariantChange(updated);
      return updated;
    });
  };

  const handleDragEnd = (event: { active: any; over: any; }) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = transformedVariants.findIndex((item) => item.id === active.id);
      const newIndex = transformedVariants.findIndex((item) => item.id === over.id);
      const updatedItems = arrayMove(transformedVariants, oldIndex, newIndex);
      setVariants(updatedItems);
    }
  };

  useEffect(() => {
    setTransformedVariants(variants ? variants.map((variant) => ({
      ...variant,
      title: variant.name,
      url: variant.iconUrl as string,
      color: variant.iconColour,
    }))
      : []);
  }, [variants]);

   useEffect(() => {
    if (error) {
      const found = transformedVariants.find((variant) => variant.id === error.index);
      setActive(found || null);
      setMode('edit')
    }
  }, [error, transformedVariants])

  return (
    <>
    <CustomModal
      content={{
        title: "Delete Variant",
        subtitle: "Are you sure you want to delete this variant? This action cannot be undone."
      }}
      modal={{
        open: confirmationModal,
        setModal: setConfirmationModal
      }}
      actions={{
        primary: {
          tone: ToneValue.Critical,
          content: 'Delete',
          onAction: () => {
            setMode('none')
            handleRemoveVariant(variantToDelete ?? null);
          }
        }
      }}
    />
    <BlockStack gap="500">
      <Text as="h2" variant="headingLg" fontWeight="medium">
        Variants
      </Text>
      <BlockStack gap="200">
        <Card padding="300" roundedAbove="sm">
          <BlockStack gap='300'>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
              modifiers={[restrictToVerticalAxis, restrictToParentElement]}
            >
              <SortableContext items={transformedVariants ?? []} strategy={verticalListSortingStrategy}>
                <ResourceList
                  resourceName={{ singular: 'customer', plural: 'customers' }}
                  items={transformedVariants ?? []}
                  renderItem={(item, index, _id) => {
                    return (
                      <VariantItem
                        key={item.id}
                        index={_id}
                        totalItems={transformedVariants.length}
                        variant={{
                          value: item,
                          onDelete: (id) => setVariantToDelete(id),
                        }}
                        mode={{
                          value: mode as string,
                          onChange: mode => setMode(mode)
                        }}
                        active={{
                          value: active,
                          onChange: (id: number | null) => handleSetActive(id),
                          onValueChange: (value: unknown, field: keyof Variant) => handleActiveChange(value, field)
                        }}
                        setConfirmationModal={(value: boolean) => setConfirmationModal(value)}
                        error={error as VariantError}
                      />
                    );
                  } } />
              </SortableContext>
            </DndContext>
          </BlockStack>
          {/* Footer */}
          <Box paddingInline='300' paddingBlock={'300'}>
            <BlockStack gap={'500'}>
              {mode === 'create' && active &&
                <ActiveItem
                  item={active}
                  onChange={(value: any, field: keyof Variant) => {
                    handleActiveChange(value, field)
                  }}
                  onClose={(value: boolean) => value ? setMode('none') : null}
                  error={error as VariantError}
                />
                }
              {((transformedVariants && transformedVariants.length > 0) || mode === 'create') && <Divider />}
              <InlineStack blockAlign="center">
                <Button
                  variant="monochromePlain"
                  size="medium"
                  icon={PlusCircleIcon}
                  onClick={async () => {
                    const newVariant: Variant = {
                      id: transformedVariants.length > 0
                        ? transformedVariants[transformedVariants.length - 1].id + 1
                        : 0,
                      name: "",
                      glbFile: null,
                      usdzFile: null,
                      iconColour: "#ffffff",
                      iconUrl: null
                    };
                    setActive(newVariant);
                    handleVariantChange(newVariant);
                    setMode('create');
                  }}
                >
                  Add Variants
                </Button>
              </InlineStack>
            </BlockStack>
          </Box>
        </Card>
      </BlockStack>
    </BlockStack>
    </>
  );
};
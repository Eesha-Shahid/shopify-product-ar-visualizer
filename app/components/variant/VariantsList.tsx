import { useEffect, useState } from "react";

import { 
  BlockStack, 
  Text 
} from "@shopify/polaris";

import { 
  CustomDropZone, 
  CustomInlineError, 
  CustomList, 
  CustomTextfield, 
  IconSection 
} from "app/components";

import { AcceptedFileType } from "app/constants/enums";
import { CustomFile, IVariant } from "app/models";
import { getFileUrl } from "app/utils";

export type VariantError = {
  field: string
  error: string
  index: number
}

export type VariantsListProps = {
  variants: IVariant[];
  setVariants: React.Dispatch<React.SetStateAction<IVariant[]>>;
  error?: VariantError;
}

export const VariantsList = (props: VariantsListProps) => {
  const [activeId, setActiveId] = useState<number | null>(props.variants && props.variants.length > 0 ? props.variants[0].id : null)

  useEffect(() => {
    if (props.error) {
      setActiveId(props.error.index)
    }
  }, [props.error])

  const generateActiveHeader = (id: number) => {
    const item = props.variants.find(ele => ele.id === id) as unknown as IVariant;
      return (
        <BlockStack>
          <CustomTextfield
            label="Name"
            currentValue={item.name}
            error={props.error && props.error.field === 'name' ? props.error.error : undefined}
            onChange={(value) => {
              props.setVariants(prev =>
                prev.map(v =>
                  v.id === id ? { ...v, name: value } : v
                )
              );
            }}
          />
        </BlockStack>
      )
  }

  const generateActiveItem = (id: number) => {
    const item = props.variants.find(ele => ele.id === id) as unknown as IVariant;
    return (
      <>
        <BlockStack>
          <CustomDropZone
            label="Media: GLB File"
            title="Upload New"
            subtitle="Accepts .glb, .gltf"
            acceptedTypes={[
              AcceptedFileType.GLB,
              AcceptedFileType.GLTF,
            ]}
            onChange={(file) => {
              props.setVariants(prev =>
                prev.map(v =>
                  v.id === id 
                    ? { ...v, glbFile: { id: v.glbFile?.id, url: file as File | string } as unknown as CustomFile  } 
                    : v
                )
              );
            }}
            value={(item.glbFile && (item.glbFile as CustomFile).url as File | string) ?? undefined}
          />
          {props.error && props.error.field === 'glbFile' && <CustomInlineError error={props.error.error} />}
        </BlockStack>
        <BlockStack gap="200">
          <CustomDropZone
            label="Media: USDZ File (Optional)"
            title="Upload New"
            subtitle="Accepts .usdz"
            acceptedTypes={[AcceptedFileType.USDZ]}
            onChange={(file) => {
              props.setVariants(prev =>                                                                        
                prev.map(v =>
                  v.id === id 
                  ? { 
                    ...v, usdzFile: { id: v.usdzFile?.id, url: file as File | string } as unknown as CustomFile
                  } 
                  : v
                )
              );
            }}
            value={(item.usdzFile && (item.usdzFile as CustomFile).url as File | string) ?? undefined}           
          />
          <Text as="span" variant="bodySm" tone="subdued">
            For a more consistent and high-quality augmented reality experience on Apple devices,
            you may upload your own USDZ file. If not provided, a USDZ version will be automatically generated from your 3D model.
          </Text>
        </BlockStack>
        <IconSection
          value={{
            hexColourCode: item.iconColour,
            iconUrl: (item.iconFile && (item.iconFile as CustomFile).url as File | string) ?? null
          }}
          onChange={{
            hexColourCode: (value) => {
              props.setVariants(prev =>
                prev.map(v =>
                  v.id === id ? { ...v, iconColour: value as string } : v
                )
              );
            },
            iconUrl: (value) => {
              props.setVariants(prev =>
                prev.map(v =>
                  v.id === id 
                  ? { 
                      ...v,  iconFile: { id: v.iconFile?.id, url: value as File | string } as unknown as CustomFile 
                    } 
                  : v
                )
              );
            }
          }}
        />
      </>
    )
  }

  return (
    <CustomList
      includeDrag
      includeIcon
      title='Variants'
      activeId={{ value: activeId, onChange: (value) => setActiveId(value) }}
      resourceName={{ singular: 'variant', plural: 'variants' }}
      error={props.error?.error && !props.error.index 
        ? props.error?.error 
        : undefined}
      data={props.variants.map(item => ({
        ...item,
        title: item.name,
        img: getFileUrl(item.iconFile),
        colour: item.iconColour
      }))}
      onDataChange={(listData) => {
        const items = listData.map((ele) => ({
          name: ele.title,
          iconColour: ele.colour,
          iconFile: ele.img
        })) as unknown as IVariant[]
        props.setVariants(items)
      }}
      onItemAppend={() => {
        const newVariant: IVariant & { index: number } = {
          id: props.variants.length > 0
            ? props.variants[props.variants.length - 1].id + 1
            : 0,
          index: props.variants.length + 1,
          name: "",
          glbFile: {
            id: null, 
            url: null
          } as any,
          usdzFile: {
            id: null, 
            url: null
          } as any,
          iconColour: "#ffffff",
          iconFile: {
            id: null, 
            url: null
          } as any
        };
        props.setVariants(prev => [...prev, newVariant]);
        setActiveId(newVariant.id);
      }}
      onItemPop={async(id: number) => {
        props.setVariants(prev => prev.filter(ele => ele.id !== id));
        if (activeId === id) {
          const remainingVariants = props.variants.filter(ele => ele.id !== id);
          setActiveId(remainingVariants.length > 0 ? remainingVariants[0].id : null);
        }
      }}
      renderActiveHeader={generateActiveHeader}
      renderActiveItem={generateActiveItem}
    />
  )
}
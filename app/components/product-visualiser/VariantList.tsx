import { useCallback, useEffect, useState } from "react";
import { VariantListProps } from "./types";
import {
  CustomColorPicker,
  CustomDropZone,
  CustomTabs,
  CustomTextfield,
  Typography,
} from "app/components";
import {
  AcceptedFileType,
  ButtonVariant,
  IconType,
  ToneValue,
} from "app/constants/enums";
import { IVariant } from "app/models";
import { getFileUrl } from "app/utils";

const VariantList = (props: VariantListProps) => {
  const [state, setState] = useState<{
    activeId: number | null;
    deleteId: number | null;
  }>({
    activeId:
      props.variants && props.variants.length > 0 ? props.variants[0].id : null,
    deleteId: null,
  });

  enum VariantKey {
    Name = "name",
    GlbFile = "glbFile",
    UsdzFile = "usdzFile",
    IconFile = "iconFile",
    IconColour = "iconColour",
  }

  const handleChange = useCallback((value: unknown, fieldName: string) => {
    setState((prev) => ({ ...prev, [fieldName]: value }));
  }, []);

  useEffect(() => {
    if (props.error && props.variants.length > 0) {
      if (props.error.index < 0) {
        handleChange(null, "activeId");
      } else {
        const item = props.variants[props.error.index];
        handleChange(item.id, "activeId");
      }
    }
  }, [props.error]);

  const renderIconDetail = (
    item: IVariant & { iconType: IconType },
    onChange: (item: Partial<IVariant & { iconType: IconType }>) => void,
  ) => (
    <s-stack rowGap="small">
      <CustomTabs
        required
        label="Icon"
        options={Object.values(IconType).map((value) => ({
          label: value,
          value: value,
        }))}
        currentValue={item.iconType}
        onChange={(value) => {
          onChange({ iconType: value as IconType })
          if (value === IconType.SelectColour) {
            onChange({ iconFile: { id: null, url: null }, iconColour: "#ffffff" })
          }
          else {
            onChange({ iconColour: undefined })
          }
        }}
      />
      <s-box paddingBlockStart="base">
        {item.iconType === IconType.UploadImage ? (
          <CustomDropZone
            acceptedTypes={[
              AcceptedFileType.PNG,
              AcceptedFileType.JPEG,
              AcceptedFileType.WEBP,
            ]}
            value={item.iconFile ? (item.iconFile.url as string) : undefined}
            onChange={(file) =>
              onChange({ iconFile: { id: null, url: file as File } })
            }
            error={
              props.error &&
              props.error.field === VariantKey.IconFile &&
              item.id === props.variants[props.error.index].id
                ? props.error.error
                : undefined
            }
          />
        ) : (
          <CustomColorPicker
            color={item.iconColour}
            onChange={(value) => onChange({ iconColour: value })}
          />
        )}
      </s-box>
    </s-stack>
  );

  const ActiveItem = ({
    item,
    onChange,
    onDelete,
  }: {
    item: IVariant & { iconType: IconType };
    onChange: (item: Partial<IVariant>) => void;
    onDelete: () => void;
  }) => (
    <s-box padding="base large-300">
      <s-stack direction="inline" columnGap="small" justifyContent="end">
        <s-button
          icon="x"
          variant="tertiary"
          accessibilityLabel={`Delete Action for ${item.name}`}
          commandFor="confirmation-modal"
          onClick={onDelete}
        />
      </s-stack>
      <s-stack rowGap="large-500">
        <CustomTextfield
          required
          label="Variant Name"
          currentValue={item.name}
          onChange={(value) => onChange({ name: value })}
          error={
            props.error &&
            props.error.field === VariantKey.Name &&
            item.id === props.variants[props.error.index].id
              ? props.error.error
              : undefined
          }
        />
        <CustomDropZone
          label="Media: GLB File"
          required
          acceptedTypes={[AcceptedFileType.GLB, AcceptedFileType.GLTF]}
          value={item.glbFile ? (item.glbFile.url as string) : undefined}
          onChange={(file) =>
            onChange({ glbFile: { id: null, url: file as File } })
          }
          error={
            props.error &&
            props.error.field === VariantKey.GlbFile &&
            item.id === props.variants[props.error.index].id
              ? props.error.error
              : undefined
          }
        />
        <CustomDropZone
          label="Media: USDZ File (Optional)"
          acceptedTypes={[AcceptedFileType.USDZ]}
          value={item.usdzFile ? (item.usdzFile.url as string) : undefined}
          onChange={(file) =>
            onChange({ usdzFile: { id: null, url: file as File } })
          }
          error={
            props.error &&
            props.error.field === VariantKey.UsdzFile &&
            item.id === props.variants[props.error.index].id
              ? props.error.error
              : undefined
          }
        />
        {renderIconDetail(item, onChange)}
      </s-stack>
    </s-box>
  );

  const InactiveItem = ({
    index,
    item,
    onEdit,
    onDelete,
  }: {
    index: number;
    item: IVariant & { iconType: IconType };
    onEdit: () => void;
    onDelete: () => void;
  }) => (
    <s-clickable
      borderStyle="solid none none none"
      border="base"
      paddingInline="base"
      paddingBlock="small"
    >
      <s-grid gridTemplateColumns="1fr auto" gap="base" alignItems="center">
        <s-stack
          direction="inline"
          columnGap="small"
          paddingInlineStart="small"
          alignItems="center"
        >
          <s-heading>{index + 1}.</s-heading>
          {item.iconType === IconType.UploadImage ? (
            <s-thumbnail
              alt={`Thumbnail for ${item.name}`}
              src={getFileUrl(item.iconFile) ?? "/image-placeholder.jpeg"}
            />
          ) : (
            <div
              style={{
                width: "57px",
                height: "57px",
                borderRadius: "0.5rem",
                marginLeft: "2px",
                backgroundColor: item.iconColour,
                border: "1px solid #dddcdcff",
              }}
            />
          )}
          <s-text color={item.name.trim() === "" ? "subdued" : "base"}>
            {item.name.trim() === "" ? "No Name" : item.name}
          </s-text>
        </s-stack>

        <s-stack direction="inline" columnGap="small">
          <s-button
            icon="edit"
            variant="tertiary"
            accessibilityLabel={`Edit Action for ${item.name}`}
            onClick={onEdit}
          />
          <s-button
            icon="x"
            variant="tertiary"
            commandFor="confirmation-modal"
            accessibilityLabel={`Delete Action for ${item.name}`}
            onClick={onDelete}
          />
        </s-stack>
      </s-grid>
    </s-clickable>
  );

  const listMarkup = () => {
    if (!props.variants || props.variants.length === 0) return null;

    return (
      <>
        {props.variants.map((item, index) => (
          <s-stack key={item.id}>
            {state.activeId === item.id ? (
              <>
                {index >= 1 && <s-divider />}
                <ActiveItem
                  item={item}
                  onChange={(updated) =>
                    props.setVariants((prev) =>
                      prev.map((p) =>
                        p.id === item.id ? { ...p, ...updated } : p,
                      ),
                    )
                  }
                  onDelete={() => handleChange(item.id, "deleteId")}
                />
              </>
            ) : (
              <InactiveItem
                index={index}
                item={item}
                onEdit={() => handleChange(item.id, "activeId")}
                onDelete={() => handleChange(item.id, "deleteId")}
              />
            )}
          </s-stack>
        ))}
      </>
    );
  };

  const footerMarkup = () => (
    <s-clickable
      borderStyle="solid none none none"
      border="base"
      paddingInline="base"
      paddingBlock="small"
    >
      <s-button
        icon="plus-circle"
        variant={ButtonVariant.Tertiary}
        accessibilityLabel="Add Action for Variants"
        onClick={() => {
          const newVariant: IVariant & { iconType: IconType } = {
            id:
              props.variants.length > 0
                ? props.variants[props.variants.length - 1].id + 1
                : 0,
            name: "",
            iconType: IconType.UploadImage,
            glbFile: {
              id: null,
              url: null,
            },
            usdzFile: {
              id: null,
              url: null,
            },
            iconFile: {
              id: null,
              url: null,
            },
            iconColour: "#ffffff",
          };
          props.setVariants((prev) => [...prev, newVariant]);
          handleChange(newVariant.id, "activeId");
        }}
      >
        Add Variants
      </s-button>
    </s-clickable>
  );

  return (
    <s-stack rowGap="large-200">
      <Typography type="heading" text="Variants" size="base" />
      <s-section padding="none">
        {listMarkup()}
        {footerMarkup()}
        <s-modal id="confirmation-modal" heading={`Delete Variant`}>
          <s-text>{`Are you sure you want to delete this variant? This action cannot be undone.`}</s-text>
          <s-button
            slot="secondary-actions"
            commandFor="confirmation-modal"
            command="--hide"
          >
            Close
          </s-button>
          <s-button
            slot="primary-action"
            variant={ButtonVariant.Primary}
            tone={ToneValue.Critical}
            commandFor="confirmation-modal"
            command="--hide"
            onClick={() => {
              props.setVariants((prev) =>
                prev.filter((ele) => ele.id !== state.deleteId),
              );
              if (state.activeId === state.deleteId)
                handleChange(null, "activeId");
            }}
          >
            Delete
          </s-button>
        </s-modal>
      </s-section>
    </s-stack>
  );
};

export default VariantList;

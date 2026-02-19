import { Form } from "react-router";
import {
  ConnectedItems,
  CustomSelect,
  CustomTextfield,
  ErrorBanner,
  SectionLayout,
  VisualiserPreview,
} from "app/components";
import { CollectionVisualiserFormProps } from "./types";
import { capitalize, ErrorPayload, parseError, updateState } from "app/utils";
import { useEffect, useState } from "react";
import { StatusType } from "app/constants/enums";
import { ItemProps } from "../common/types";
import { IProductVisualiser } from "app/models";

const CollectionVisualiserForm = ({
  data,
  setData,
  bannerState,
  setBannerState,
  validation,
}: CollectionVisualiserFormProps) => {
  const [errorPayload, setErrorPayload] = useState<ErrorPayload | null>(null);

  enum ColumnKey {
    Name = "name",
    Status = "status",
    ConnectedPages = "connectedPages",
    ConnectedVisualisers = "connectedVisualisers",
  }

  useEffect(() => {
    if (validation && !validation.success) {
      const errorPayload = parseError(validation);
      setErrorPayload(errorPayload);
      setTimeout(() => setErrorPayload(null), 3000);
    }
  }, [validation]);

  const sectionOneMarkup = () => (
    <s-stack rowGap="large-300">
      <SectionLayout title={data.name} onBack="/app/collection-visualisers">
        <CustomTextfield
          label="Name"
          currentValue={data.name}
          onInput={(value) =>
            setData((prev) => updateState(prev, ColumnKey.Name, value))
          }
          error={
            errorPayload && errorPayload.key === ColumnKey.Name
              ? errorPayload.error
              : undefined
          }
        />
      </SectionLayout>
      <ConnectedItems<ItemProps>
        id="product-visualiser"
        resourceName={{
          singular: "product visualiser",
          plural: "product visualisers",
        }}
        connectedItems={
          (data.connectedVisualisers
            ?.map((visualiserID) =>
              data.visualisers.find(
                (visualiser) => visualiser.id === visualiserID,
              ),
            )
            .filter((p): p is IProductVisualiser & ItemProps =>
              Boolean(p),
            ) as ItemProps[]) ?? []
        }
        emptyPlaceholder={{
          isVisible: true, 
          message: "Please add the product visualisers you want to include in this collection visualiser."
        }}
        items={data.visualisers}
        action={{
          onRemove: (id: number) => {
            setData((prev) =>
              updateState(
                prev,
                ColumnKey.ConnectedVisualisers,
                data.connectedVisualisers.filter(
                  (visualiserID) => visualiserID !== id,
                ),
              ),
            );
          },
          onSave: (visualisers: ItemProps[]) => {
            setData((prev) =>
              updateState(
                prev,
                ColumnKey.ConnectedVisualisers,
                visualisers.map((visualiser) => visualiser.id),
              ),
            );
          },
        }}
      />
      <ConnectedItems<ItemProps>
        id="page-item"
        title="Display On Website Pages"
        resourceName={{
          singular: "Page / Product Page",
          plural: "Pages / Product Pages",
        }}
        connectedItems={
          (data.connectedPages
            ?.map((pageID) => data.pages.find((page) => page.id === pageID))
            .filter((p): p is ItemProps => Boolean(p)) as ItemProps[]) ?? []
        }
        emptyPlaceholder={{
          isVisible: true, 
          message: "Please select all the pages where you want to display the collection visualiser."
        }}
        items={data.pages}
        action={{
          onRemove: (id: number) => {
            setData((prev) =>
              updateState(
                prev,
                ColumnKey.ConnectedPages,
                data.connectedPages.filter((pageID) => pageID !== id),
              ),
            );
          },
          onSave: (pages: ItemProps[]) => {
            setData((prev) =>
              updateState(
                prev,
                ColumnKey.ConnectedPages,
                pages.map((page) => page.id),
              ),
            );
          },
        }}
      />
    </s-stack>
  );

  const sectionTwoMarkup = () => (
    <s-stack rowGap="large-300">
      <SectionLayout>
        <CustomSelect
          label="Status"
          options={Object.values(StatusType)
            .filter((status) => status !== StatusType.Disabled)
            .map((status) => ({
              value: status,
              label: capitalize(status),
            }))}
          error={
            errorPayload && errorPayload.key === ColumnKey.Status
              ? errorPayload.error
              : undefined
          }
          currentValue={data.status}
          onChange={(value) =>
            setData((prev) =>
              updateState(prev, ColumnKey.Status, value as StatusType),
            )
          }
        />
      </SectionLayout>
      <VisualiserPreview
        visualisers={data.visualisers.filter((visualiser) =>
          data.connectedVisualisers.some((id) => id === visualiser.id),
        )}
      />
    </s-stack>
  );

  return (
    <Form>
      <s-stack rowGap="small">
        <ErrorBanner
          content={bannerState.content as string}
          visible={bannerState.visible}
          onDismiss={setBannerState}
        />
        <s-grid gridTemplateColumns="2fr 1fr" gap="base">
          {sectionOneMarkup()}
          {sectionTwoMarkup()}
        </s-grid>
      </s-stack>
    </Form>
  );
};

export default CollectionVisualiserForm;

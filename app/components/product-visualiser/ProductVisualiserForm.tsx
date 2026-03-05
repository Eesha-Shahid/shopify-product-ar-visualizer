import { useEffect, useState } from "react";
import { ProductVisualiserFormProps } from "./types";
import {
  capitalize,
  ErrorPayload,
  parseError,
  scrollToError,
  updateState,
} from "app/utils";
import { Form, useLocation, useRouteLoaderData } from "react-router";
import {
  ConnectedItems,
  CustomDropZone,
  CustomInlineError,
  CustomSelect,
  CustomTabs,
  CustomTextfield,
  ErrorBanner,
  SectionLayout,
  VariantList,
  VariantPreview,
} from "app/components";
import { AcceptedFileType, StatusType } from "app/constants/enums";
import { imperialLabels, metricLabels } from "app/constants";
import { IProduct, IRootData } from "app/models";

const ProductVisualiserForm = ({
  data,
  setData,
  bannerState,
  setBannerState,
  validation,
  onBack,
}: ProductVisualiserFormProps) => {
  const location = useLocation();
  const routeId = location.pathname.includes("/app/create-product-visualiser")
    ? "routes/app.create-product-visualiser"
    : "routes/app.product-visualiser.$id";

  const [isLarge, setIsLarge] = useState(false);
  const { products } = useRouteLoaderData(routeId) as { products: IProduct[] };
  const { generalSettings } = useRouteLoaderData("routes/app") as IRootData;
  const [errorPayload, setErrorPayload] = useState<ErrorPayload | null>(null);

  enum ColumnKey {
    Name = "name",
    Status = "status",
    MetricUnit = "metricUnit",
    ImperialUnit = "imperialUnit",
    ThumbnailFile = "thumbnailFile",
    Variants = "variants",
    ConnectedProducts = "connectedProducts",
  }

  useEffect(() => {
    if (validation && !validation.success) {
      let errorPayload = parseError(validation);
      const { field, key, index } = errorPayload;
      setErrorPayload(errorPayload);
      setTimeout(() => {
        if (key === ColumnKey.Variants) {
          if (index !== undefined) {
            scrollToError(`${ColumnKey.Variants}-${field}-${index}`);
          } else {
            scrollToError(ColumnKey.Variants);
          }
        } else {
          scrollToError(key);
        }
      }, 0);
      setTimeout(() => setErrorPayload(null), 3000);
    }
  }, [validation]);

  useEffect(() => {
    const handleResize = () => {
      setIsLarge(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sectionOneMarkup = () => (
    <s-stack rowGap="large-300">
      <SectionLayout title={data.name} onBack={onBack}>
        <CustomTextfield
          id={ColumnKey.Name}
          required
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
      <s-stack rowGap="small">
        <VariantList
          variants={data.variants}
          setVariants={(updater) =>
            setData((prev) => ({
              ...prev,
              variants:
                typeof updater === "function"
                  ? updater(prev.variants)
                  : updater,
            }))
          }
          inlineError={Boolean(
            errorPayload &&
            errorPayload.field === ColumnKey.Variants &&
            errorPayload.key === ColumnKey.Variants &&
            errorPayload.index === -1,
          )}
          error={
            errorPayload &&
            errorPayload.index !== undefined &&
            errorPayload.field &&
            errorPayload.key === ColumnKey.Variants
              ? {
                  ...errorPayload,
                  index: errorPayload.index as number,
                  field: errorPayload.field as string,
                }
              : undefined
          }
        />
        <CustomInlineError
          error={
            errorPayload &&
            errorPayload.field === ColumnKey.Variants &&
            errorPayload.key === ColumnKey.Variants &&
            errorPayload.index === -1
              ? errorPayload.error
              : undefined
          }
        />
      </s-stack>
      <SectionLayout title="Measurement Units">
        <s-stack direction="inline" columnGap="large-500">
          <CustomTabs
            label="Metric Units"
            options={Object.keys(metricLabels).map((unit, i) => ({
              label: unit,
              value: unit.toLowerCase(),
            }))}
            currentValue={data.metricUnit}
            onChange={(value) =>
              setData((prev) => updateState(prev, ColumnKey.MetricUnit, value))
            }
          />
          <CustomTabs
            label="Imperial Units"
            options={Object.keys(imperialLabels).map((unit, i) => ({
              label: unit,
              value: unit.toLowerCase(),
            }))}
            currentValue={data.imperialUnit}
            onChange={(value) =>
              setData((prev) =>
                updateState(prev, ColumnKey.ImperialUnit, value),
              )
            }
          />
        </s-stack>
      </SectionLayout>
      <ConnectedItems<IProduct>
        id="product"
        title="Display On Product Pages"
        resourceName={{
          singular: "product",
          plural: "products",
        }}
        emptyPlaceholder={{
          isVisible: true,
          message:
            "Please select all the product pages where you want to display the product visualiser.",
        }}
        connectedItems={
          (data.connectedProducts
            ?.map((productId) =>
              products.find((p) => p.id === Number(productId)),
            )
            .filter((p): p is IProduct => Boolean(p)) as IProduct[]) ?? []
        }
        items={products}
        action={{
          onRemove: (id: number) => {
            setData((prev) =>
              updateState(
                prev,
                ColumnKey.ConnectedProducts,
                data.connectedProducts.filter(
                  (productId) => Number(productId) !== id,
                ),
              ),
            );
          },
          onSave: (products: IProduct[]) => {
            setData((prev) =>
              updateState(
                prev,
                ColumnKey.ConnectedProducts,
                products.map((product) => product.id),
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
      <SectionLayout>
        <CustomDropZone
          id={ColumnKey.ThumbnailFile}
          required
          label="Thumbnail Image"
          acceptedTypes={[
            AcceptedFileType.PNG,
            AcceptedFileType.JPEG,
            AcceptedFileType.WEBP,
          ]}
          value={
            data.thumbnailFile ? (data.thumbnailFile.url as string) : undefined
          }
          onChange={(file) =>
            setData((prev) =>
              updateState(prev, ColumnKey.ThumbnailFile, {
                id: null,
                url: file,
              }),
            )
          }
          error={
            errorPayload && errorPayload.key === ColumnKey.ThumbnailFile
              ? errorPayload.error
              : undefined
          }
        />
      </SectionLayout>
      <VariantPreview
        variants={data.variants}
        currentUnit={{
          metric: data.metricUnit,
          imperial: data.imperialUnit,
          decimal: generalSettings
            ? (generalSettings.decimalUnit as 0 | 1 | 2 | 3)
            : 1,
        }}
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
        <div
          style={{
            display: "flex",
            flexDirection: isLarge ? "row" : "column",
            gap: "1rem",
          }}
        >
          {/* Left column: 2fr */}
          <div style={{ flex: 2 }}>{sectionOneMarkup()}</div>

          {/* Right column: 1fr */}
          <div style={{ flex: 1 }}>{sectionTwoMarkup()}</div>
        </div>
      </s-stack>
    </Form>
  );
};

export default ProductVisualiserForm;

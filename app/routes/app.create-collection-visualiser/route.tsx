import { useCallback, useEffect, useMemo, useState } from "react";
import {
  useNavigation,
  useNavigate,
  useSubmit,
  useLoaderData,
  redirect,
  useActionData,
  useBlocker,
} from "react-router";
import { CollectionVisualiserForm, PageLayout } from "app/components";
import {
  createCollectionVisualier,
  getProductVisualisers,
  getAllPages,
  updateConnectedPages,
} from "app/api";

import { prepareFailedResponse, resolveAll } from "app/utils";
import {
  StatusType,
  ButtonVariant,
  ToneValue,
  IconType,
} from "app/constants/enums";
import { CollectionVisualiserSchema } from "app/definitions/validators/collection-visualiser";

// Types
import type { IProductVisualiser } from "app/models";
import type {
  ActionFunction,
  ActionFunctionArgs,
  LoaderFunction,
  LoaderFunctionArgs,
} from "react-router";
import type {
  PageItem,
  CollectionVisualiserFormState,
  CollectionVisualiserState,
} from "app/components/collection-visualiser/types";
import { authenticate } from "app/shopify.server";

export const loader: LoaderFunction = async ({
  request,
}: LoaderFunctionArgs) => {
  try {
    const { session, admin } = await authenticate.admin(request);
    const [visualisersResponse, pagesResponse] = await resolveAll([
      getProductVisualisers(session.shop),
      getAllPages(admin, session.shop),
    ]);
    if (visualisersResponse.error) throw new Error(visualisersResponse.error);
    if (pagesResponse.error) throw new Error(pagesResponse.error);
    return {
      productVisualisers: visualisersResponse.data,
      pages: pagesResponse.data,
    };
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Create Collection Visualiser Data",
    );
  }
};

export const action: ActionFunction = async ({
  request,
}: ActionFunctionArgs) => {
  const { session } = await authenticate.admin(request);
  const formData = Object.fromEntries(await request.formData());
  try {
    const [visualiserResponse] = await resolveAll([
      createCollectionVisualier(
        {
          name: formData.name as string,
          shop: session.shop,
          status: formData.status as StatusType,
        },
        JSON.parse(formData.connectedVisualisers as string) as number[],
      ),
    ]);
    if (visualiserResponse.error) throw new Error(visualiserResponse.error);
    const connectedPages = formData.connectedPages
      ? (JSON.parse(formData.connectedPages as string) as PageItem[])
      : [];
    const [updateResponse] = await resolveAll([
      updateConnectedPages(
        session.shop,
        visualiserResponse.data.id,
        connectedPages,
      ),
    ]);
    if (updateResponse.error) throw new Error(updateResponse.error);
    return redirect("/app/collection-visualisers");
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Update Collection Visualiser",
    );
  }
};

export default function CreateCollectionVisualiser() {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const submit = useSubmit();
  const isSubmitting = navigation.state === "submitting";
  const actionData = useActionData();
  const { productVisualisers, pages } = useLoaderData<{
    productVisualisers: IProductVisualiser[];
    pages: PageItem[];
  }>();

  const [formState, setFormState] = useState<CollectionVisualiserFormState>({
    name: "",
    status: StatusType.Active,
    visualisers:
      productVisualisers.map((visualiser) => ({
        ...visualiser,
        title: visualiser.name,
        url: visualiser.thumbnailFile?.url as string,
        variants: visualiser.variants.map((variant) => ({
          ...variant,
          iconType: variant.iconFile?.url
            ? IconType.UploadImage
            : IconType.SelectColour,
        })),
      })) ?? [],
    connectedVisualisers: [],
    pages:
      pages.map((page) => ({
        ...page,
        status: page.type,
      })) ?? [],
    connectedPages: [],
  });

  const [state, setState] = useState<CollectionVisualiserState>({
    initialData: formState,
    validation: null,
    modalVisibility: false,
    bannerState: {
      content: null,
      visible: false,
    },
    isDirty: false,
    leaveDirty: false,
  });

  const isDirty = useMemo(
    () => JSON.stringify(formState) !== JSON.stringify(state.initialData),
    [formState, state.initialData],
  );

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname
  );

  useEffect(() => {
    if (blocker.state === "blocked") {
      const openBtn = document.getElementById("open-unsaved-modal") as HTMLElement | null;
      openBtn?.click();
    }
  }, [blocker.state]);

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof CollectionVisualiserState | string) => {
      if (fieldName.includes(".")) {
        const [parent, child] = fieldName.split(".") as [
          keyof CollectionVisualiserState,
          string,
        ];
        setState((prev) => ({
          ...prev,
          [parent]: {
            ...(prev[parent] as unknown as Record<string, unknown>),
            [child]: value,
          },
        }));
      } else {
        setState((prev) => ({ ...prev, [fieldName]: value }));
      }
    },
    [],
  );

  const handleSubmit = () => {
    const validation = CollectionVisualiserSchema.safeParse(formState);
    if (!validation.success) {
      handleChange(validation, "validation");
      return;
    }

    const { name, status, connectedPages, connectedVisualisers } = formState;
    const formData = new FormData();
    formData.append("name", name);
    formData.append("status", status);
    formData.append(
      "connectedPages",
      JSON.stringify(pages.filter((page) => connectedPages.includes(page.id))),
    );
    formData.append(
      "connectedVisualisers",
      JSON.stringify(connectedVisualisers),
    );
    submit(formData, { method: "post", encType: "multipart/form-data" });
  };

  const handleDiscard = () => {
    navigate("/app/collection-visualisers");
  };

  const handleHide = () => {
    if (blocker.state === "blocked") blocker.reset();
  }

  useEffect(() => {
    if (actionData?.error) {
      shopify.toast.show(
        "Couldn’t save. Please fix the errors on the page and try again.",
        {
          duration: 3000,
          isError: true,
        },
      );
      handleChange(
        {
          content: actionData.error as string,
          visible: true,
        },
        "bannerState",
      );

      const timeout = setTimeout(() => {
        handleChange(
          {
            content: actionData.error as string,
            visible: true,
          },
          "bannerState",
        );
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [actionData]);

  const actions = {
    primary: {
      content: "Save",
      accessibilityLabel: "Save action label",
      onClick: handleSubmit,
      loading: isSubmitting,
      disabled: !isDirty,
    },
    secondary: {
      content: "Discard",
      accessibilityLabel: "Discard action label",
      onClick: () => handleDiscard(),
      disabled: isSubmitting || !isDirty,
    },
  };

  return (
    <PageLayout
      title="3D & AR Collection Visualisers"
      showFooterPrimaryAction
      primaryAction={actions.primary}
      secondaryAction={actions.secondary}
    >
      <s-divider />
      <CollectionVisualiserForm
        data={formState}
        setData={setFormState}
        validation={state.validation}
        bannerState={state.bannerState}
        setBannerState={(value) => handleChange(value, "bannerState")}
        onBack={handleDiscard}
      />
      <div style={{ display: "none" }}>
        <s-button
          id="open-unsaved-modal"
          commandFor="unsaved-modal-settings"
          command="--show"
        />
      </div>
      <s-modal id="unsaved-modal-settings" heading="Unsaved Changes" onHide={handleHide}>
        <s-text>
          You have unsaved changes. If you leave now, your changes will be lost.
          Are you sure you want to continue without saving?
        </s-text>
        <s-button
          slot="secondary-actions"
          commandFor="unsaved-modal-settings"
          command="--hide"
          onClick={handleHide}>
          Cancel
        </s-button>
        <s-button
          slot="primary-action"
          tone={ToneValue.Critical}
          variant={ButtonVariant.Primary}
          commandFor="unsaved-modal-settings"
          command="--hide"
          onClick={() => {
            if (blocker.state === "blocked") {
              blocker.proceed();
            } else {
              handleDiscard();
            }
          }}
        >
          Leave
        </s-button>
      </s-modal>
    </PageLayout>
  );
}

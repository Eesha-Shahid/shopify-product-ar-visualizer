import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Form,
  useNavigation,
  useRouteLoaderData,
  useSubmit,
} from "react-router";
import { CustomTextfield, CustomComboBox, SectionLayout, Typography } from "app/components";
import { ErrorPayload, parseError } from "app/utils";
import { ButtonVariant } from "app/constants/enums";

// Types
import type { NewModelFormType } from "app/models";
import type { Product } from "@shopify/app-bridge-react";
import { NewModalFormSchema } from "app/definitions/validators/new-modal-form";

const NewModelForm = () => {
  const submit = useSubmit();
  const navigation = useNavigation();
  const { products } = useRouteLoaderData("routes/app.create-3d-models") as {
    products: Product[];
  };

  const [selectedItems, setSelectedItems] = useState<
    { id: string; label: string }[]
  >([]);
  const [formState, setFormState] = useState<NewModelFormType>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    products: [],
  });

  enum ColumnKey {
    FirstName = "firstName",
    LastNamae = "lastName",
    Email = "email",
    Phone = "phone",
    Message = "message",
    Products = "products",
  }

  const [errorPayload, setErrorPayload] = useState<ErrorPayload | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const prevNavState = useRef(navigation.state);

  const deselectedOptions = useMemo(
    () =>
      products.map((product) => ({
        label: product.title,
        id: product.id,
      })),
    [products],
  );

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof NewModelFormType) => {
      setFormState((prev) => ({ ...prev, [fieldName]: value }));
    },
    [],
  );

  const handleSubmit = () => {
    const validation = NewModalFormSchema.safeParse(formState);
    if (validation && !validation.success) {
      let errorPayload = parseError(validation);
      setErrorPayload(errorPayload);
      setTimeout(() => setErrorPayload(null), 3000);
      return;
    }

    const formData = new FormData();
    formData.append("formAction", "custom-configurator-request");

    for (const [key, value] of Object.entries(formState)) {
      formData.append(
        key,
        typeof value === "object" ? JSON.stringify(value) : value,
      );
    }
    submit(formData, { method: "post", action: "/app/create-3d-models" });
  };

  useEffect(() => {
    const productList = products.filter((product) =>
      selectedItems.some((item) => item.id === product.id),
    );
    handleChange(productList, "products");
  }, [selectedItems]);

  useEffect(() => {
    if (prevNavState.current === "loading" && navigation.state === "idle") {
      setSubmitted(true);
      setFormState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
        products: [],
      });
      setSelectedItems([])
      setErrorPayload(null);
    }
    prevNavState.current = navigation.state;
  }, [navigation.state]);

  const renderForm = () => {
    if (submitted) {
      return (
        <s-stack gap='base'>
          <s-stack
            gap="large"
            justifyContent="center"
            alignItems="center"
            paddingBlock="large-500"
            paddingInlineStart="large-100"
          >
            <Typography
              type="heading"
              size="lg"
              text="Thank you. Your request has been submitted."
            />
            <Typography
              type="paragraph"
              size="sm"
              text={
                <>
                  Our team will review the details and get back to you within 1
                  to 2 business days. Please keep an eye out for an email from{" "}
                  <strong>info@shopxr.org</strong>.
                </>
              }
            />
          </s-stack>
          <s-stack direction="inline" justifyContent="end">
            <s-button
              onClick={() => setSubmitted(false)}
              variant={ButtonVariant.Primary}
            >
              Submit Another Request
            </s-button>
          </s-stack>
        </s-stack>
      );
    }
    return (
      <Form>
        <s-stack gap="large">
          <s-grid gridTemplateColumns="repeat(12, 1fr)" gap="base">
            <s-grid-item gridColumn="span 6">
              <CustomTextfield
                label="First Name"
                currentValue={formState.firstName}
                onChange={(value) => handleChange(value, "firstName")}
                error={
                  errorPayload && errorPayload.key === ColumnKey.FirstName
                    ? errorPayload.error
                    : undefined
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 6">
              <CustomTextfield
                label="Last Name"
                currentValue={formState.lastName}
                onChange={(value) => handleChange(value, "lastName")}
                error={
                  errorPayload && errorPayload.key === ColumnKey.LastNamae
                    ? errorPayload.error
                    : undefined
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 6">
              <CustomTextfield
                type="email"
                label="Email"
                currentValue={formState.email}
                onChange={(value) => handleChange(value, "email")}
                error={
                  errorPayload && errorPayload.key === ColumnKey.Email
                    ? errorPayload.error
                    : undefined
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 6">
              <CustomTextfield
                type="tel"
                label="Phone Number"
                currentValue={formState.phone}
                onChange={(value) => handleChange(value, "phone")}
                error={
                  errorPayload && errorPayload.key === ColumnKey.Phone
                    ? errorPayload.error
                    : undefined
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 12">
              <CustomComboBox
                label="Product Selection"
                placeholder="Search Product"
                detail="Browse and select the products that you like to create the
                      3D models for."
                options={deselectedOptions}
                selectedOptions={selectedItems}
                onChange={setSelectedItems}
                error={
                  errorPayload && errorPayload.key === ColumnKey.Products
                    ? errorPayload.error
                    : undefined
                }
              />
            </s-grid-item>
            <s-grid-item gridColumn="span 12">
              <CustomTextfield
                type="textarea"
                label="Additional Message For Us:"
                currentValue={formState.message}
                onChange={(value) => handleChange(value, "message")}
                error={
                  errorPayload && errorPayload.key === ColumnKey.Message
                    ? errorPayload.error
                    : undefined
                }
              />
            </s-grid-item>
          </s-grid>
          <s-stack direction="inline" justifyContent="end">
            <s-button
              loading={navigation.state === "submitting"}
              variant={ButtonVariant.Primary}
              onClick={handleSubmit}
            >
              Submit
            </s-button>
          </s-stack>
        </s-stack>
      </Form>
    );
  };

  return <SectionLayout title="Create 3D Models">{renderForm()}</SectionLayout>;
};

export default NewModelForm;

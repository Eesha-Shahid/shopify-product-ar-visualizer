import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigation, useRouteLoaderData, useSubmit } from "@remix-run/react";

import {
  BlockStack,
  Box,
  Text,
  Button,
  Card,
  Form,
  InlineStack,
  FormLayout,
} from "@shopify/polaris";

import { CustomTextfield, CustomComboBox } from "app/components";
import { ResponsePayload, validateNewModelForm } from "app/utils";

// Types
import type { NewModelFormType } from "app/models";
import type { Product } from "@shopify/app-bridge-react";

const NewModelForm = () => {
  const submit = useSubmit();
  const navigation = useNavigation();
  const { data } = useRouteLoaderData("routes/app.create-3d-models") as ResponsePayload<{ products: Product[] }>
  const { products } = data;

  const [form, setForm] = useState<NewModelFormType>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    products: [],
  });

  const [errorState, setErrorState] = useState<Partial<NewModelFormType>>({});
  const [submitted, setSubmitted] = useState(false);
  const prevNavState = useRef(navigation.state);

  const deselectedOptions = useMemo(
    () =>
      products.map((product) => ({
        label: product.title,
        value: product.id,
      })),
    [products],
  );

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof NewModelFormType) => {
      setForm((prev) => ({ ...prev, [fieldName]: value }));
    },
    [],
  );

  const handleErrorChange = useCallback((value: unknown, fieldName: string) => {
    setErrorState((prev) => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleSubmit = () => {
    const trimmedForm = Object.fromEntries(
      Object.entries(form).map(([key, val]) => [
        key,
        typeof val === "string" ? val.trim() : val,
      ]),
    ) as NewModelFormType;

    const { valid, key, error } = validateNewModelForm(trimmedForm);

    if (!valid && key) {
      handleErrorChange(error, key.toString());
      setTimeout(() => handleErrorChange(undefined, key.toString()), 3000);
      return;
    }

    const formData = new FormData();
    formData.append("formAction", "custom-configurator-request");

    for (const [key, value] of Object.entries(trimmedForm)) {
      formData.append(
        key,
        typeof value === "object" ? JSON.stringify(value) : value,
      );
    }
    submit(formData, { method: "post", action: "/app/create-3d-models" });
  };

  useEffect(() => {
    if (prevNavState.current === "loading" && navigation.state === "idle") {
      setSubmitted(true);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        products: [],
        message: "",
      });
      setErrorState({});
    }
    prevNavState.current = navigation.state;
  }, [navigation.state]);

  if (submitted) {
    return (
      <Card padding={"1200"}>
        <BlockStack gap="400">
          <Text as="h2" variant="headingLg" alignment="center">
            Thank you. Your request has been submitted.
          </Text>
          <Text as="p" variant="bodyMd" alignment="center">
            Our team will review the details and get back to you within 1 to 2
            business days. Please keep an eye out for an email from{" "}
            <strong>info@shopxr.org</strong>.
          </Text>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Button variant="primary" onClick={() => setSubmitted(false)}>
              Submit Another Request
            </Button>
          </div>
        </BlockStack>
      </Card>
    );
  }

  return (
    <Box paddingBlockEnd="1000">
      <Card padding="800">
        <Form onSubmit={handleSubmit}>
          <BlockStack gap="800">
            <FormLayout.Group>
              <CustomTextfield
                label="First Name"
                currentValue={form.firstName}
                onChange={(value) => handleChange(value, "firstName")}
                autoComplete="given-name"
                error={errorState.firstName ?? undefined}
              />
              <CustomTextfield
                label="Last Name"
                currentValue={form.lastName}
                onChange={(value) => handleChange(value, "lastName")}
                autoComplete="family-name"
                error={errorState.lastName ?? undefined}
              />
            </FormLayout.Group>
            <FormLayout.Group>
              <CustomTextfield
                type="email"
                label="Email"
                currentValue={form.email}
                onChange={(value) => handleChange(value, "email")}
                autoComplete="email"
                error={errorState.email ?? undefined}
              />
              <CustomTextfield
                type="tel"
                label="Phone Number"
                currentValue={form.phone}
                onChange={(value) => handleChange(value, "phone")}
                autoComplete="tel"
                error={errorState.phone ?? undefined}
              />
            </FormLayout.Group>
            <CustomComboBox
              multiple
              includeIcon
              content={{
                label: "Product Selection",
                placeholder: "Search Products",
                options: deselectedOptions,
                resourceName: {
                  singular: "product",
                  plural: "products",
                },
                helpText: (
                  <Text as="p">
                    Browse and select the products that you like to create the
                    3D models for.
                  </Text>
                ),
              }}
              onChange={(selected, action) => {
                const updated = [...form.products];

                if (Array.isArray(selected) && selected.length === 0) {
                  handleChange([], "products");
                } else {
                  if (action === "add") {
                    const match = products.find(
                      (product) => product.id === selected,
                    );
                    if (!match) return;
                    if (!updated.some((p) => p.id === match.id)) {
                      updated.push(match);
                      handleChange(updated, "products");
                    }
                  } else if (action === "remove") {
                    const filtered = updated.filter((p) => p.id !== selected);
                    handleChange(filtered, "products");
                  }
                }
              }}
            />
            <CustomTextfield
              label="Additional Message For Us:"
              currentValue={form.message}
              onChange={(value) => handleChange(value, "message")}
              multiline={4}
              autoComplete="off"
              error={errorState.message ?? undefined}
            />
            <InlineStack align="end">
              <Button
                submit
                variant="primary"
                loading={navigation.state === "submitting"}
              >
                Submit
              </Button>
            </InlineStack>
          </BlockStack>
        </Form>
      </Card>
    </Box>
  );
};

export default NewModelForm;

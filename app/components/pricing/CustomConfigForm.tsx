import {
  BlockStack,
  Text,
  Button,
  Form,
  Page,
  Card,
  FormLayout,
  InlineStack,
} from "@shopify/polaris";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigation, useSubmit } from "@remix-run/react";
import { validateConfigForm } from "app/utils";
import { CustomTextfield } from "app/components";
import type { ConfiguratorFormType } from "app/models";

const CustomConfiguratorForm = () => {
  const submit = useSubmit();
  const navigation = useNavigation();
  const [form, setForm] = useState<ConfiguratorFormType>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errorState, setErrorState] = useState<Partial<ConfiguratorFormType>>({});
  const [submitted, setSubmitted] = useState(false);
  const prevNavState = useRef(navigation.state);

  const handleChange = useCallback((value: unknown, fieldName: keyof ConfiguratorFormType) => {
    setForm(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleErrorChange = useCallback((value: unknown, fieldName: string) => {
    setErrorState(prev => ({ ...prev, [fieldName]: value }));
  }, []);

  const handleSubmit = () => {
    const trimmedForm = Object.fromEntries(
      Object.entries(form).map(([key, val]) => [key, typeof val === "string" ? val.trim() : val])
    ) as ConfiguratorFormType;

    const { valid, key, error } = validateConfigForm(trimmedForm);

    if (!valid && key) {
      handleErrorChange(error, key.toString());
      setTimeout(() => handleErrorChange(undefined, key.toString()), 3000);
      return;
    }

    const formData = new FormData();
    formData.append("formAction", "custom-configurator-request");

    for (const [key, value] of Object.entries(trimmedForm)) {
      formData.append(key, value);
    }

    submit(formData, { method: "post", action: "/app/plans" });
  };
  
  useEffect(() => {
    if (prevNavState.current === 'loading' && navigation.state === 'idle') {
      setSubmitted(true);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: ""
      });
      setErrorState({});
    }
    prevNavState.current = navigation.state;
  }, [navigation.state]);

  const renderHeader = () => (
    <BlockStack gap="400">
      <Text as="p" variant="bodyLg">
        If you offer a highly configurable product and need a solution to showcase the full range of options, we’re here to help.
      </Text>

      <Text as="p" variant="bodyLg">
        Beyond our standard plans, we provide{' '}
        <Text as="span" fontWeight="bold">
          3D and augmented reality product configurator development
        </Text>{' '}
        tailored to your unique product requirements, whether that includes advanced logic, interactive features, or full integration with your platform.
      </Text>

      <Text as="p" variant="bodyLg">
        Simply submit the form below and our team will get in touch to discuss how we can bring your vision to life.
      </Text>
    </BlockStack>
  )

  const renderForm = () => {
    if (submitted) {
      return (
        <Card padding={'1200'}>
          <BlockStack gap="400">
            <Text as="h2" variant="headingLg" alignment="center">
              Thank you. Your request has been submitted.
            </Text>
            <Text as="p" variant="bodyMd" alignment="center">
              Our team will review the details and get back to you within 1 to 2 business days.
              Please keep an eye out for an email from <strong>info@shopxr.org</strong>.
            </Text>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Button variant="primary" onClick={() => setSubmitted(false)}>
                Submit Another Request
              </Button>
            </div>
          </BlockStack>
        </Card>
      )
    }
      
    return (
      <Card padding="800">
        <Form onSubmit={handleSubmit}>
          <BlockStack gap="800">
            <FormLayout.Group>
              <CustomTextfield
                label="First Name"
                currentValue={form.firstName}
                onChange={(value) => handleChange(value, 'firstName')}
                autoComplete="given-name"
                error={errorState.firstName ?? undefined}
              />
              <CustomTextfield
                label="Last Name"
                currentValue={form.lastName}
                onChange={(value) => handleChange(value, 'lastName')}
                autoComplete="family-name"
                error={errorState.lastName ?? undefined}
              />
            </FormLayout.Group>

            <FormLayout.Group>
              <CustomTextfield
                type="email"
                label="Email"
                currentValue={form.email}
                onChange={(value) => handleChange(value, 'email')}
                autoComplete="email"
                error={errorState.email ?? undefined}
              />
              <CustomTextfield
                type="tel"
                label="Phone Number"
                currentValue={form.phone}
                onChange={(value) => handleChange(value, 'phone')}
                autoComplete="tel"
                error={errorState.phone ?? undefined}
              />
            </FormLayout.Group>

            <CustomTextfield
              label="Please share more details about the product you are looking to create a 3D configurator for:"
              currentValue={form.message}
              onChange={(value) => handleChange(value, 'message')}
              multiline={4}
              autoComplete="off"
              error={errorState.message ?? undefined}
            />

            <InlineStack align='end'>
              <Button submit variant="primary" loading={navigation.state === 'submitting'}>
                Submit
              </Button>
            </InlineStack>
          </BlockStack>
        </Form>
      </Card>
    )
  }


  return (
    <Page
      fullWidth
      title="Need a Custom 3D Product Configurator?"
    >
      <BlockStack gap="600">
        {renderHeader()}
        {renderForm()}
      </BlockStack>
    </Page>
  );
}

export default CustomConfiguratorForm;
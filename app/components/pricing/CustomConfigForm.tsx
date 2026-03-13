import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigation, useSubmit, Form } from "react-router";
import { ErrorPayload, parseError } from "app/utils";
import { ButtonVariant } from "app/constants/enums";
import { CustomTextfield, Typography } from "app/components";

// Types
import { CustomConfiguratorFormSchema } from "app/definitions/validators/custom-configurator-form";
import type { ConfiguratorFormType } from "app/models";

const CustomConfiguratorForm = () => {
  const submit = useSubmit();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const isSending =
    isSubmitting &&
    navigation.formData?.get("formAction") === "custom-configurator-request";
  const [formState, setFormState] = useState<ConfiguratorFormType>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  enum ColumnKey {
    FirstName = "firstName",
    LastNamae = "lastName",
    Email = "email",
    Phone = "phone",
    Message = "message",
  }

  const [errorPayload, setErrorPayload] = useState<ErrorPayload | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const prevNavState = useRef(navigation.state);

  const handleChange = useCallback(
    (value: unknown, fieldName: keyof ConfiguratorFormType) => {
      setFormState((prev) => ({ ...prev, [fieldName]: value }));
    },
    [],
  );

  const handleSubmit = () => {
    const validation = CustomConfiguratorFormSchema.safeParse(formState);

    if (validation && !validation.success) {
      const errorPayload = parseError(validation);
      setErrorPayload(errorPayload);
      setTimeout(() => setErrorPayload(null), 3000);
      return;
    }

    const formData = new FormData();
    formData.append("formAction", "custom-configurator-request");

    const trimmedForm = Object.fromEntries(
      Object.entries(formState).map(([key, val]) => [
        key,
        typeof val === "string" ? val.trim() : val,
      ]),
    ) as ConfiguratorFormType;

    for (const [key, value] of Object.entries(trimmedForm)) {
      formData.append(key, value);
    }

    submit(formData, { method: "post", action: "/app/plans" });
  };

  useEffect(() => {
    if (prevNavState.current === "submitting" && navigation.state === "idle") {
      setSubmitted(true);
      setFormState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      });
      setErrorPayload(null);
    }
    prevNavState.current = navigation.state;
  }, [navigation.state]);

  const renderHeader = () => (
    <s-stack rowGap="large-200">
      <Typography
        type="heading"
        text="Need a Custom 3D Product Configurator?"
        size="lg"
      />
      <s-stack gap="base">
        <Typography
          type="paragraph"
          size="sm"
          text="If you offer a highly configurable product and need a solution to showcase the full range of options, we’re here to help."
        />
        <Typography
          type="paragraph"
          size="sm"
          text={
            <>
              Beyond our standard plans, we provide custom{" "}
              <strong>
                {" "}
                3D and augmented reality product configurator development{" "}
              </strong>
              tailored to your unique product requirements, whether that
              includes advanced logic, interactive features, or full integration
              with your platform.
            </>
          }
        />
        <Typography
          type="paragraph"
          size="sm"
          text="Simply submit the form below and our team will get in touch to discuss how we can bring your vision to life."
        />
      </s-stack>
    </s-stack>
  );

  const renderForm = () => {
    if (submitted) {
      return (
        <s-section padding="base">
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
        </s-section>
      );
    }

    return (
      <s-box
        padding="large-200"
        background="base"
        borderRadius="base"
        borderWidth="base"
        borderColor="base"
      >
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
                <CustomTextfield
                  type="textarea"
                  label="Please share more details about the product you are looking to create a 3D configurator for:"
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
                loading={isSending}
                variant={ButtonVariant.Primary}
                onClick={handleSubmit}
              >
                Submit
              </s-button>
            </s-stack>
          </s-stack>
        </Form>
      </s-box>
    );
  };

  return (
    <s-stack gap="base">
      {renderHeader()}
      {renderForm()}
    </s-stack>
  );
};

export default CustomConfiguratorForm;

import InputContainer from "../../../../ui/molecules/InputContainer";

function GoogleAnalytics({ errors, register, isPending }) {
  return (
    <>
      <InputContainer
        hasError={Boolean(errors.provider_config?.property_id)}
        inputId="property_id"
        isTypeInverse
      >
        <InputContainer.InputTxt>Property ID</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="e.g. 123456789"
          {...register("provider_config.property_id", {
            required: "Google Analytics Property ID is required.",
            pattern: {
              value: /^\d+$/,
              message: "Property ID must contain only numbers.",
            },
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.property_id?.message ||
            "Enter your Google Analytics 4 Property ID."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.client_id)}
        inputId="client_id"
        isTypeInverse
      >
        <InputContainer.InputTxt>Client ID</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="Enter your Google OAuth Client ID"
          {...register("provider_config.client_id", {
            required: "Google OAuth Client ID is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.client_id?.message ||
            "Enter the OAuth Client ID from Google Cloud Console."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.client_secret)}
        inputId="client_secret"
        isTypeInverse
      >
        <InputContainer.InputTxt>Client Secret</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="Enter your Google OAuth Client Secret"
          {...register("provider_config.client_secret", {
            required: "Google OAuth Client Secret is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.client_secret?.message ||
            "Enter the OAuth Client Secret from Google Cloud Console."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.refresh_token)}
        inputId="refresh_token"
        isTypeInverse
      >
        <InputContainer.InputTxt>Refresh Token</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="Enter your Google OAuth Refresh Token"
          {...register("provider_config.refresh_token", {
            required: "Google OAuth Refresh Token is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.refresh_token?.message ||
            "Enter the Refresh Token generated through Google OAuth 2.0."}
        </InputContainer.InputTxt>
      </InputContainer>
    </>
  );
}

export default GoogleAnalytics;

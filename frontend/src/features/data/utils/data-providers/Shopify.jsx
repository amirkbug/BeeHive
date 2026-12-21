import InputContainer from "../../../../ui/molecules/InputContainer";

function Shopify({ errors, isPending, register }) {
  return (
    <>
      <InputContainer
        hasError={Boolean(errors.provider_config?.shop_domain)}
        inputId="shop_domain"
        isTypeInverse
      >
        <InputContainer.InputTxt>Shop Domain</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="your-store.myshopify.com"
          {...register("provider_config.shop_domain", {
            required: "Shopify shop domain is required.",
            pattern: {
              value: /^[a-zA-Z0-9-]+\.myshopify\.com$/i,
              message: "Enter a valid Shopify domain.",
            },
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.shop_domain?.message ||
            "Enter your Shopify store domain."}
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
          placeholderText="Enter your Shopify Client ID"
          {...register("provider_config.client_id", {
            required: "Shopify Client ID is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.client_id?.message ||
            "Enter the Client ID from your Shopify app credentials."}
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
          type="password"
          placeholderText="Enter your Shopify Client Secret"
          {...register("provider_config.client_secret", {
            required: "Shopify Client Secret is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.client_secret?.message ||
            "Enter the Client Secret from your Shopify app credentials."}
        </InputContainer.InputTxt>
      </InputContainer>
    </>
  );
}

export default Shopify;

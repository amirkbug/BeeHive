import InputContainer from "../../../../ui/molecules/InputContainer";

function CustomProvider({ errors, isPending, register }) {
  return (
    <>
      <InputContainer
        hasError={Boolean(errors.provider_config?.api_endpoint)}
        inputId="api_endpoint"
        isTypeInverse
      >
        <InputContainer.InputTxt>API Endpoint</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="https://api.example.com/data"
          {...register("provider_config.api_endpoint", {
            required: "API endpoint is required.",
            validate: (value) => {
              try {
                const url = new URL(value);

                return (
                  ["http:", "https:"].includes(url.protocol) ||
                  "Endpoint must use HTTP or HTTPS."
                );
              } catch {
                return "Please enter a valid URL.";
              }
            },
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.api_endpoint?.message ||
            "Enter an API endpoint that returns a JSON array of records."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.api_key)}
        inputId="api_key"
        isTypeInverse
      >
        <InputContainer.InputTxt>API Key</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          type="password"
          placeholderText="Enter your API key"
          {...register("provider_config.api_key", {
            required: "API key is required.",
            minLength: {
              value: 8,
              message: "API key must contain at least 8 characters.",
            },
            maxLength: {
              value: 256,
              message: "API key must not exceed 256 characters.",
            },
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.api_key?.message ||
            "Enter the API key sent through the X-API-Key request header."}
        </InputContainer.InputTxt>
      </InputContainer>
    </>
  );
}

export default CustomProvider;

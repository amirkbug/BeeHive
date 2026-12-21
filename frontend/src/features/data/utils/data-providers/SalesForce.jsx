import InputContainer from "../../../../ui/molecules/InputContainer";
function SalesForce({ errors, register, isPending }) {
  return (
    <InputContainer
      hasError={Boolean(errors.provider_config?.salesforce_url)}
      inputId="salesforce_url"
      isTypeInverse
    >
      <InputContainer.InputTxt>Salesforce Instance URL</InputContainer.InputTxt>

      <InputContainer.Input
        disabled={isPending}
        LeftIcon={null}
        placeholderText="https://your-domain.my.salesforce.com"
        {...register("provider_config.salesforce_url", {
          required: "Salesforce instance URL is required.",
          validate: (value) => {
            try {
              const url = new URL(value);

              return (
                (url.protocol === "https:" &&
                  /\.salesforce\.com$/i.test(url.hostname)) ||
                "Please enter a valid Salesforce instance URL."
              );
            } catch {
              return "Please enter a valid Salesforce URL.";
            }
          },
        })}
      />

      <InputContainer.InputTxt classNameOnError="text-destructive-500">
        {errors.provider_config?.salesforce_url?.message ||
          "Enter your Salesforce instance URL."}
      </InputContainer.InputTxt>
    </InputContainer>
  );
}

export default SalesForce;

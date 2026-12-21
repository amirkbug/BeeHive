import InputContainer from "../../../../ui/molecules/InputContainer";

function HubSpot({ errors, register, isPending }) {
  return (
    <InputContainer
      hasError={Boolean(errors.provider_config?.access_token)}
      inputId="access_token"
      isTypeInverse
    >
      <InputContainer.InputTxt>Access Token</InputContainer.InputTxt>

      <InputContainer.Input
        disabled={isPending}
        LeftIcon={null}
        type="password"
        placeholderText="Enter your HubSpot access token"
        {...register("provider_config.access_token", {
          required: "HubSpot access token is required.",
        })}
      />

      <InputContainer.InputTxt classNameOnError="text-destructive-500">
        {errors.provider_config?.access_token?.message ||
          "Enter the access token of your HubSpot Private App."}
      </InputContainer.InputTxt>
    </InputContainer>
  );
}

export default HubSpot;

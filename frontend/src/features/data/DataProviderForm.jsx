import HubSpot from "./utils/data-providers/HubSpot";
import SalesForce from "./utils/data-providers/SalesForce";
import Shopify from "./utils/data-providers/Shopify";
import CustomProvider from "./utils/data-providers/CustomProvider";
import GoogleAnalyticsForm from "./utils/data-providers/GoogleAnalyticsForm";
import PostGresSql from "./utils/data-providers/PostGresSql";

function DataProviderForm({ dataProvider, errors, register, isPending }) {
  if (dataProvider === "custom_api") {
    return (
      <CustomProvider
        errors={errors}
        register={register}
        isPending={isPending}
      />
    );
  }

  if (dataProvider === "google_analytics") {
    return (
      <GoogleAnalyticsForm
        errors={errors}
        register={register}
        isPending={isPending}
      />
    );
  }

  if (dataProvider === "shopify") {
    return (
      <Shopify errors={errors} register={register} isPending={isPending} />
    );
  }

  if (dataProvider === "salesforce") {
    return (
      <SalesForce errors={errors} register={register} isPending={isPending} />
    );
  }

  if (dataProvider === "hubspot") {
    return (
      <HubSpot errors={errors} register={register} isPending={isPending} />
    );
  }

  if (dataProvider === "postgresql") {
    return (
      <PostGresSql errors={errors} register={register} isPending={isPending} />
    );
  }
}

export default DataProviderForm;

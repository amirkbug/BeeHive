import InputContainer from "../../ui/molecules/InputContainer";

function DataProviderForm({
  dataProvider,
  selectedTypeInverse,
  errors,
  register,
}) {
  if (dataProvider === "custom_api") {
    return (
      <>
        <InputContainer
          hasError={Boolean(errors.provider_config?.api_endpoint)}
          inputId="api_endpoint"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>API Endpoint</InputContainer.InputTxt>

          <InputContainer.Input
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
              "Enter the URL of the API endpoint that provides your data."}
          </InputContainer.InputTxt>
        </InputContainer>
        <InputContainer
          hasError={Boolean(errors.provider_config?.api_key)}
          inputId="api_key"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>API Key</InputContainer.InputTxt>

          <InputContainer.Input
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
              "Enter the authentication key required to access your API."}
          </InputContainer.InputTxt>
        </InputContainer>{" "}
      </>
    );
  }

  if (dataProvider === "google_analytics") {
    return (
      <InputContainer
        hasError={Boolean(errors.provider_config?.property_id)}
        inputId="property_id"
        type={selectedTypeInverse}
      >
        <InputContainer.InputTxt>Property ID</InputContainer.InputTxt>

        <InputContainer.Input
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
            "Enter the Google Analytics 4 Property ID you want to connect."}
        </InputContainer.InputTxt>
      </InputContainer>
    );
  }

  if (dataProvider === "shopify") {
    return (
      <InputContainer
        hasError={Boolean(errors.provider_config?.store_url)}
        inputId="store_url"
        type={selectedTypeInverse}
      >
        <InputContainer.InputTxt>Store URL</InputContainer.InputTxt>

        <InputContainer.Input
          LeftIcon={null}
          placeholderText="your-store.myshopify.com"
          {...register("provider_config.store_url", {
            required: "Shopify store URL is required.",
            pattern: {
              value: /^(?:https?:\/\/)?[a-zA-Z0-9-]+\.myshopify\.com\/?$/i,
              message: "Please enter a valid Shopify store URL.",
            },
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.store_url?.message ||
            "Enter your Shopify store URL to identify your online store."}
        </InputContainer.InputTxt>
      </InputContainer>
    );
  }

  if (dataProvider === "salesforce") {
    return (
      <InputContainer
        hasError={Boolean(errors.provider_config?.salesforce_url)}
        inputId="salesforce_url"
        type={selectedTypeInverse}
      >
        <InputContainer.InputTxt>
          Salesforce Instance URL
        </InputContainer.InputTxt>

        <InputContainer.Input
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

  if (dataProvider === "hubspot") {
    return (
      <InputContainer
        hasError={Boolean(errors.provider_config?.portal_id)}
        inputId="portal_id"
        type={selectedTypeInverse}
      >
        <InputContainer.InputTxt>Portal ID</InputContainer.InputTxt>

        <InputContainer.Input
          LeftIcon={null}
          placeholderText="e.g. 12345678"
          {...register("provider_config.portal_id", {
            required: "HubSpot Portal ID is required.",
            pattern: {
              value: /^\d+$/,
              message: "Portal ID must contain only numbers.",
            },
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.portal_id?.message ||
            "Enter your HubSpot Portal ID to identify your account."}
        </InputContainer.InputTxt>
      </InputContainer>
    );
  }

  if (dataProvider === "mysql") {
    return (
      <>
        <InputContainer
          hasError={Boolean(errors.provider_config?.host)}
          inputId="host"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Host</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            placeholderText="e.g. localhost"
            {...register("provider_config.host", {
              required: "Database host is required.",
              maxLength: {
                value: 255,
                message: "Host must not exceed 255 characters.",
              },
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.host?.message ||
              "Enter the hostname or IP address of your database."}
          </InputContainer.InputTxt>
        </InputContainer>

        <InputContainer
          hasError={Boolean(errors.provider_config?.port)}
          inputId="port"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Port</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            type="number"
            placeholderText="3306"
            {...register("provider_config.port", {
              required: "Database port is required.",
              valueAsNumber: true,
              min: {
                value: 1,
                message: "Port must be at least 1.",
              },
              max: {
                value: 65535,
                message: "Port cannot exceed 65535.",
              },
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.port?.message ||
              "Enter your PostgreSQL database port. Default: 5432."}
          </InputContainer.InputTxt>
        </InputContainer>

        <InputContainer
          hasError={Boolean(errors.provider_config?.database_name)}
          inputId="database_name"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Database Name</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            placeholderText="e.g. sales_db"
            {...register("provider_config.database_name", {
              required: "Database name is required.",
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.database_name?.message ||
              "Enter the name of your MySQL database."}
          </InputContainer.InputTxt>
        </InputContainer>

        <InputContainer
          hasError={Boolean(errors.provider_config?.username)}
          inputId="username"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Username</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            placeholderText="Enter database username"
            {...register("provider_config.username", {
              required: "Database username is required.",
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.username?.message ||
              "Enter your database username."}
          </InputContainer.InputTxt>
        </InputContainer>

        <InputContainer
          hasError={Boolean(errors.provider_config?.password)}
          inputId="password"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Password</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            type="password"
            placeholderText="Enter database password"
            {...register("provider_config.password", {
              required: "Database password is required.",
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.password?.message ||
              "Enter your MySQL database password."}
          </InputContainer.InputTxt>
        </InputContainer>
      </>
    );
  }

  if (dataProvider === "postgresql") {
    return (
      <>
        <InputContainer
          hasError={Boolean(errors.provider_config?.host)}
          inputId="host"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Host</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            placeholderText="e.g. localhost"
            {...register("provider_config.host", {
              required: "Database host is required.",
              maxLength: {
                value: 255,
                message: "Host must not exceed 255 characters.",
              },
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.host?.message ||
              "Enter the hostname or IP address of your database."}
          </InputContainer.InputTxt>
        </InputContainer>

        <InputContainer
          hasError={Boolean(errors.provider_config?.port)}
          inputId="port"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Port</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            type="number"
            placeholderText="5432"
            {...register("provider_config.port", {
              required: "Database port is required.",
              valueAsNumber: true,
              min: {
                value: 1,
                message: "Port must be at least 1.",
              },
              max: {
                value: 65535,
                message: "Port cannot exceed 65535.",
              },
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.port?.message ||
              "Enter your PostgreSQL database port. Default: 5432."}
          </InputContainer.InputTxt>
        </InputContainer>

        <InputContainer
          hasError={Boolean(errors.provider_config?.database_name)}
          inputId="database_name"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Database Name</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            placeholderText="e.g. sales_db"
            {...register("provider_config.database_name", {
              required: "Database name is required.",
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.database_name?.message ||
              "Enter the name of your MySQL database."}
          </InputContainer.InputTxt>
        </InputContainer>

        <InputContainer
          hasError={Boolean(errors.provider_config?.username)}
          inputId="username"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Username</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            placeholderText="Enter database username"
            {...register("provider_config.username", {
              required: "Database username is required.",
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.username?.message ||
              "Enter your database username."}
          </InputContainer.InputTxt>
        </InputContainer>

        <InputContainer
          hasError={Boolean(errors.provider_config?.password)}
          inputId="password"
          type={selectedTypeInverse}
        >
          <InputContainer.InputTxt>Password</InputContainer.InputTxt>

          <InputContainer.Input
            LeftIcon={null}
            type="password"
            placeholderText="Enter database password"
            {...register("provider_config.password", {
              required: "Database password is required.",
            })}
          />

          <InputContainer.InputTxt classNameOnError="text-destructive-500">
            {errors.provider_config?.password?.message ||
              "Enter your MySQL database password."}
          </InputContainer.InputTxt>
        </InputContainer>
      </>
    );
  }
}

export default DataProviderForm;

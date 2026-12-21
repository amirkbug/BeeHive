import InputContainer from "../../../../ui/molecules/InputContainer";

function PostGresSql({ errors, register, isPending }) {
  return (
    <>
      <InputContainer
        hasError={Boolean(errors.provider_config?.host)}
        inputId="host"
        isTypeInverse
      >
        <InputContainer.InputTxt>Host</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="e.g. localhost"
          {...register("provider_config.host", {
            required: "Database host is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.host?.message ||
            "Enter your PostgreSQL server hostname or IP address."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.port)}
        inputId="port"
        isTypeInverse
      >
        <InputContainer.InputTxt>Port</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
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
            "Enter your PostgreSQL port. Default: 5432."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.database_name)}
        inputId="database_name"
        isTypeInverse
      >
        <InputContainer.InputTxt>Database Name</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="e.g. beehive_test"
          {...register("provider_config.database_name", {
            required: "Database name is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.database_name?.message ||
            "Enter the name of your PostgreSQL database."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.username)}
        inputId="username"
        isTypeInverse
      >
        <InputContainer.InputTxt>Username</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="Database username"
          {...register("provider_config.username", {
            required: "Database username is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.username?.message ||
            "Enter your PostgreSQL username."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.password)}
        inputId="password"
        isTypeInverse
      >
        <InputContainer.InputTxt>Password</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          type="password"
          placeholderText="Database password"
          {...register("provider_config.password", {
            required: "Database password is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.password?.message ||
            "Enter your PostgreSQL password."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.schema)}
        inputId="schema"
        isTypeInverse
      >
        <InputContainer.InputTxt>Schema</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="public"
          {...register("provider_config.schema", {
            required: "Database schema is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.schema?.message ||
            "Enter the PostgreSQL schema containing your table."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.table)}
        inputId="table"
        isTypeInverse
      >
        <InputContainer.InputTxt>Table Name</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="orders"
          {...register("provider_config.table", {
            required: "Table name is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.table?.message ||
            "Enter the table containing your data."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.id_column)}
        inputId="id_column"
        isTypeInverse
      >
        <InputContainer.InputTxt>ID Column</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="id"
          {...register("provider_config.id_column", {
            required: "ID column is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.id_column?.message ||
            "Enter the column used as the record identifier."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.amount_column)}
        inputId="amount_column"
        isTypeInverse
      >
        <InputContainer.InputTxt>Amount Column</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="total_amount"
          {...register("provider_config.amount_column", {
            required: "Amount column is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.amount_column?.message ||
            "Enter the column containing the numeric amount."}
        </InputContainer.InputTxt>
      </InputContainer>

      <InputContainer
        hasError={Boolean(errors.provider_config?.date_column)}
        inputId="date_column"
        isTypeInverse
      >
        <InputContainer.InputTxt>Date Column</InputContainer.InputTxt>

        <InputContainer.Input
          disabled={isPending}
          LeftIcon={null}
          placeholderText="created_at"
          {...register("provider_config.date_column", {
            required: "Date column is required.",
          })}
        />

        <InputContainer.InputTxt classNameOnError="text-destructive-500">
          {errors.provider_config?.date_column?.message ||
            "Enter the column containing the record date."}
        </InputContainer.InputTxt>
      </InputContainer>
    </>
  );
}

export default PostGresSql;

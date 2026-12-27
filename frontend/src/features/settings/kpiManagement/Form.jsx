import InputContainer from "../../../ui/molecules/InputContainer";
import DropDownWithExplanation from "../../../ui/molecules/DropDownWithExplanation";
import IconWithText from "../../../ui/atoms/IconWithText";
import TargetInputs from "./TargetInputs";

import {
  WalletMoneyIcon,
  GraphUpIcon,
  UsersGroupRoundedIcon,
  CartLargeIcon,
  TargetIcon,
  DatabaseIcon,
  DangerTriangleIcon,
} from "@solar-icons/react/linear";
import { Controller } from "react-hook-form";
import { useGetDataSources } from "../../data/utils/useGetDataSources";
import InnerLoading from "../../../pages/InnerLoading";
import NoData from "../../../ui/organs/NoData";

const trendDirectionOptions = [
  { value: "higher_is_better", label: "📈 Higher is Better" },
  { value: "lower_is_better", label: "📉 Lower is Better" },
];

const numberFormatOptions = [
  { value: "currency", label: "💵 Currency ($2,323)" },
  { value: "number", label: "🔢 Number (2,323)" },
  { value: "compact", label: "📈 Compact (2.3K)" },
  { value: "decimal", label: "➗ Decimal (2,323.45)" },
];

const Icon = [
  {
    value: "wallet-money",
    label: <IconWithText isTypeInverse Icon={WalletMoneyIcon} title="Wallet" />,
  },
  {
    value: "graph-up",
    label: <IconWithText isTypeInverse Icon={GraphUpIcon} title="Graph" />,
  },
  {
    value: "users-group-rounded",
    label: (
      <IconWithText isTypeInverse Icon={UsersGroupRoundedIcon} title="Users" />
    ),
  },
  {
    value: "cart-large",
    label: <IconWithText isTypeInverse Icon={CartLargeIcon} title="Cart" />,
  },
  {
    value: "target",
    label: <IconWithText isTypeInverse Icon={TargetIcon} title="Target" />,
  },
  {
    value: "database",
    label: <IconWithText isTypeInverse Icon={DatabaseIcon} title="Database" />,
  },
];

//Objects for rendering  components easier

const dropDownContents = [
  {
    name: "trend_direction",
    title: "Trend Direction",
    explanation:
      "Choose whether higher or lower values indicate better performance.",
    options: trendDirectionOptions,
  },
  {
    name: "number_format",
    title: "Number Format",
    explanation: "Choose how the KPI value should be displayed.",
    options: numberFormatOptions,
  },
  {
    name: "icon",
    title: "Icon Display",
    explanation:
      "Select an icon to visually represent this KPI on your dashboard.",
    options: Icon,
  },
];

const firstTargetInputsContents = [{ name: "weekly", title: "Weekly" }];

const secondTargetInputsContents = [
  { name: "monthly", title: "Monthly" },
  { name: "yearly", title: "Yearly" },
];

//Base classes
const baseClasses = {
  form: `
    flex flex-col
    items-center
    w-full h-full
    gap-15
    `,
};

//Component itself
function Form({
  register,
  control,
  formState,
  mutateIsPending,
  kpis = [],
  selectedKpi,
}) {
  const { errors } = formState;
  const {
    data: allDataSources,
    isPending: allDataSourcesIsPending,
    error: allDataSourcesError,
  } = useGetDataSources();

  if (allDataSourcesIsPending) {
    return <InnerLoading />;
  }

  if (allDataSourcesError) {
    return (
      <NoData
        Icon={DangerTriangleIcon}
        title="Unable to load KPI settings"
        description="We couldn't retrieve your KPI settings. Please try again later."
      />
    );
  }

  const kpiSelectedIds = kpis
    .filter((kpi) => kpi.data_source !== selectedKpi?.data_source)
    .map((kpi) => kpi.data_source);

  const availableDataSources = allDataSources.filter(
    (dataSource) => !kpiSelectedIds.includes(dataSource.id),
  );

  const dataSourceOptions = availableDataSources.map((dataSource) => ({
    value: dataSource.id,
    label: dataSource.name,
  }));

  const noOption = {
    value: null,
    label: "Clear data source",
  };

  const finalDataSourceOptions = [...dataSourceOptions, noOption];

  return (
    <section className={baseClasses.form}>
      <InputContainer
        hasError={Boolean(errors.title)}
        inputId="title"
        token="md"
        isTypeInverse
      >
        <InputContainer.InputTxt>KPI Title</InputContainer.InputTxt>
        <InputContainer.Input
          disabled={mutateIsPending}
          LeftIcon={null}
          placeholderText="e.g. Total Revenue"
          type="text"
          {...register("title", {
            maxLength: {
              value: 30,
              message: "Title must not exceed 30 characters.",
            },
          })}
        />
        <InputContainer.InputTxt>
          {errors?.title?.message
            ? errors.title.message
            : "Enter the main title displayed on the KPI card."}
        </InputContainer.InputTxt>
      </InputContainer>

      <Controller
        name="data_source"
        control={control}
        render={({ field }) => (
          <DropDownWithExplanation
            mutateIsPending={mutateIsPending}
            dropDownName="Data Source"
            explanation="Select the data source used to calculate this KPI. Each data source can only be assigned to one KPI."
            options={finalDataSourceOptions}
            value={field.value}
            onChange={field.onChange}
            isTypeInverse={true}
          />
        )}
      />

      {dropDownContents.map((content) => (
        <Controller
          key={content.name}
          name={content.name}
          control={control}
          render={({ field }) => {
            return (
              <DropDownWithExplanation
                mutateIsPending={mutateIsPending}
                dropDownName={content.title}
                explanation={content.explanation}
                options={content.options}
                value={field.value}
                onChange={field.onChange}
                isTypeInverse={true}
              />
            );
          }}
        />
      ))}
      <InputContainer
        hasError={Boolean(errors.kpiCaption)}
        token="md"
        isTypeInverse
      >
        <InputContainer.InputTxt>KPI Caption</InputContainer.InputTxt>
        <InputContainer.Input
          disabled={mutateIsPending}
          LeftIcon={null}
          placeholderText="e.g. Revenue generated this month"
          type="text"
          id="title"
          {...register("kpi_caption", {
            maxLength: {
              value: 60,
              message: "Caption must not exceed 60 characters.",
            },
          })}
        />
        <InputContainer.InputTxt>
          {errors?.kpiCaption?.message
            ? errors.kpiCaption.message
            : "Enter the main title displayed on the KPI card."}
        </InputContainer.InputTxt>
      </InputContainer>
      <TargetInputs
        mutateIsPending={mutateIsPending}
        errors={errors}
        contents={firstTargetInputsContents}
        register={register}
      />

      <TargetInputs
        mutateIsPending={mutateIsPending}
        errors={errors}
        contents={secondTargetInputsContents}
        register={register}
      />
    </section>
  );
}

export default Form;

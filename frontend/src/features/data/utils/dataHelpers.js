//calculate data number temp
export const convertDataSourceToNumber = (dataProvider) => {
  const data = {
    google_analytics: {
      balance: 125_000,
      daily_profit: 2_450,
      weekly_profit: 17_150,
      monthly_profit: 68_500,
      yearly_profit: 824_000,
    },

    shopify: {
      balance: 48_750,
      daily_profit: 1_280,
      weekly_profit: 8_960,
      monthly_profit: 32_400,
      yearly_profit: 389_000,
    },

    salesforce: {
      balance: 86_200,
      daily_profit: 950,
      weekly_profit: 6_650,
      monthly_profit: 24_800,
      yearly_profit: 297_600,
    },

    hubspot: {
      balance: 35_600,
      daily_profit: 720,
      weekly_profit: 5_040,
      monthly_profit: 18_900,
      yearly_profit: 226_800,
    },

    mysql: {
      balance: 12_450,
      daily_profit: 340,
      weekly_profit: 2_380,
      monthly_profit: 9_200,
      yearly_profit: 110_400,
    },

    postgresql: {
      balance: 18_900,
      daily_profit: 510,
      weekly_profit: 3_570,
      monthly_profit: 14_600,
      yearly_profit: 175_200,
    },

    custom_api: {
      balance: 64_300,
      daily_profit: 1_120,
      weekly_profit: 7_840,
      monthly_profit: 28_700,
      yearly_profit: 344_400,
    },
  };

  return (
    data[dataProvider] ?? {
      balance: 0,
      daily_profit: 0,
      weekly_profit: 0,
      monthly_profit: 0,
      yearly_profit: 0,
    }
  );
};
//Calculating whether the user is in profit or loss
export const calculateRowShadowClasses = (row, id) => {
  const values = [row.weekly_profit, row.monthly_profit, row.yearly_profit];

  const profitCount = values.filter((value) => value > 0).length;
  const lossCount = values.filter((value) => value < 0).length;

  if (row.id === id) {
    return "shadow-200-BoxShadowM";
  }

  if (profitCount === lossCount) {
    return "hover:shadow-200-BoxShadowM";
  }

  return profitCount > lossCount
    ? "hover:shadow-200-success-BoxShadowM"
    : "hover:shadow-200-destructure-BoxShadowM";
};

//Sort the data by searchparams

export const sortDataBy = (sortBy, data = []) => {
  const sortedData = [...data];

  switch (sortBy) {
    case "yearly":
      return sortedData.sort(
        (a, b) => (b.yearly_profit ?? 0) - (a.yearly_profit ?? 0),
      );

    case "monthly":
      return sortedData.sort(
        (a, b) => (b.monthly_profit ?? 0) - (a.monthly_profit ?? 0),
      );

    case "weekly":
      return sortedData.sort(
        (a, b) => (b.weekly_profit ?? 0) - (a.weekly_profit ?? 0),
      );

    case "amount":
      return sortedData.sort(
        (a, b) => (b.current_amount ?? 0) - (a.current_amount ?? 0),
      );

    case "title":
      return sortedData.sort((a, b) => a.name.localeCompare(b.name));

    default:
      return sortedData.sort(
        (a, b) => (b.weekly_profit ?? 0) - (a.weekly_profit ?? 0),
      );
  }
};

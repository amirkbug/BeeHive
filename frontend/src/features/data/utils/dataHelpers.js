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

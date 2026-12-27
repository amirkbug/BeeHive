function useCustomColor(type = "warning", data = {}) {
  const {
    successColor,
    warningColor,
    destructiveColor,
    destructiveColorSecondary,
    warningColorSecondary,
    successColorSecondary,
  } = data;

  const primaryCustomColor =
    type === "destructive"
      ? destructiveColor
      : type === "success"
        ? successColor
        : warningColor;

  const secondaryCustomColor =
    type === "destructive"
      ? destructiveColorSecondary
      : type === "success"
        ? successColorSecondary
        : warningColorSecondary;

  return { primaryCustomColor, secondaryCustomColor };
}

export default useCustomColor;

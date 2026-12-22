function CustomContent({ active, payload, backgroundColor }) {
  if (!active || !payload?.length) {
    return null;
  }

  const isScatter = payload[0].payload.timestamp !== undefined;

  return (
    <div
      style={{
        backgroundColor,
        color: payload[0].color || payload[0].fill,
        border: "1px solid currentColor",
        borderRadius: "8px",
        padding: "8px 12px",
      }}
    >
      {isScatter ? (
        <>
          <p>
            {new Date(payload[0].payload.timestamp).toLocaleDateString(
              "en-GB",
              {
                day: "2-digit",
                month: "short",
                year: "numeric",
              },
            )}
          </p>

          <p>Amount: {payload[0].payload.amount?.toLocaleString("en-US")}</p>
        </>
      ) : (
        payload.map((item) => (
          <p key={item.dataKey}>
            {item.name}: {Number(item.value).toLocaleString("en-US")}
          </p>
        ))
      )}
    </div>
  );
}

export default CustomContent;

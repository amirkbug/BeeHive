import NoData from "../../ui/organs/NoData";

const baseClasses = {
  tr: `
    flex flex-row
    justify-center
    `,
};

function DataSourceErrorHandling({ error }) {
  return (
    <tr className={baseClasses.tr}>
      <td>
        {error ? (
          <NoData
            Icon={null}
            title="Failed to load data sources."
            description="We couldn't retrieve your data sources. Please try again later."
          />
        ) : (
          <NoData
            Icon={null}
            title="No Data Sources Connected"
            description="Your data sources list is empty. Connect a data source to bring your data back to BeeHive."
          />
        )}
      </td>
    </tr>
  );
}

export default DataSourceErrorHandling;

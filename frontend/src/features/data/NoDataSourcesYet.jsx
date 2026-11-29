import NoData from "../../ui/organs/NoData";

import { DatabaseIcon } from "@solar-icons/react/linear";

const baseClasses = {
  tr: `
    flex flex-row
    justify-center
    `,
};

function NoDataSourcesYet() {
  return (
    <tr className={baseClasses.tr}>
      <td>
        <NoData
          Icon={DatabaseIcon}
          title="No Data Sources Connected"
          description="Your data sources list is empty. Connect a data source to bring your data back to BeeHive."
        />
      </td>
    </tr>
  );
}

export default NoDataSourcesYet;

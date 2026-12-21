import Table from "../../ui/organs/Table";
import TableRow from "./TableRow";
import DataSourceErrorHandling from "./DataSourceErrorHandling";
import InnerLoading from "../../pages/InnerLoading";

import { useSearchParams } from "react-router-dom";
import { sortDataBy } from "./utils/dataHelpers";
import { useGetDataSources } from "./utils/useGetDataSources";

const baseClasses = {
  tr: `
  flex justify-center items-center
  w-full h-full
  `,
};

function DataTable() {
  const [searchParams] = useSearchParams();
  const { data, error, isPending } = useGetDataSources();

  const sortBy = searchParams.get("sortBy") || "title";
  const sortedData = sortDataBy(sortBy, data ?? []);

  return (
    <Table>
      <Table.TableHeader />
      <Table.TableBody>
        {isPending ? (
          <tr className={baseClasses.tr}>
            <td>
              <InnerLoading />
            </td>
          </tr>
        ) : error || data.length === 0 ? (
          <DataSourceErrorHandling error={error} />
        ) : (
          sortedData.map((row) => <TableRow key={row.id} row={row} />)
        )}
      </Table.TableBody>
    </Table>
  );
}

export default DataTable;

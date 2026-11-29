import Table from "../../ui/organs/Table";
import TableRow from "./TableRow";
import NoDataSourcesYet from "./NoDataSourcesYet";

import { useSelector } from "react-redux";
import { useThemeContext } from "../../contexts/ThemeContext";
import { useSearchParams } from "react-router-dom";
import { sortDataBy } from "../../utils/dataHelpers";

function DataTable() {
  const { type } = useThemeContext();
  const [searchParams] = useSearchParams();
  const data = useSelector((state) => state.data.data);
  const sortBy = searchParams.get("sortBy") || "daily";
  const sortedData = sortDataBy(sortBy, data);

  return (
    <Table type={type}>
      <Table.TableHeader />
      <Table.TableBody>
        {sortedData.length === 0 ? (
          <NoDataSourcesYet />
        ) : (
          sortedData.map((row) => <TableRow key={row.id} row={row} />)
        )}
      </Table.TableBody>
    </Table>
  );
}

export default DataTable;

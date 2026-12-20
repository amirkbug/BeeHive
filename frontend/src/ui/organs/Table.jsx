import Button from "../molecules/Button";
import NavigationButton from "./NavigationButton";

import { DangerTriangleIcon } from "@solar-icons/react/linear";
import { createContext, memo, useContext } from "react";
import {
  WidgetIcon,
  ChartSquareIcon,
  WalletMoneyIcon,
  CalendarIcon,
  MenuDotsVerticalIcon,
  DatabaseIcon,
  ShopIcon,
  UsersGroupRoundedIcon,
  CalendarMinimalisticIcon,
  CartLargeIcon,
  GraphUpIcon,
  BuildingsIcon,
  CalendarMarkIcon,
  TargetIcon,
  CloudIcon,
  CpuIcon,
} from "@solar-icons/react/line-duotone";
import { AltArrowUpIcon, AltArrowDownIcon } from "@solar-icons/react/bold";
import CustomTooltip from "./CustomTooltip";

//Maybe in the feature i made a reusable Compound component out of that for now its perfect
//1)Create context
const TableContext = createContext();

// Dumb data
const testData = [
  {
    id: 1,
    icon_name: "shop",
    name: "International Business",
    balance: 1250000,
    weekly_profit: 125000,
    monthly_profit: -32500,
    yearly_profit: 48750,
  },
  {
    id: 2,
    icon_name: "chart-square",
    name: "Investment Portfolio",
    balance: 24850,
    weekly_profit: 1250,
    monthly_profit: 640,
    yearly_profit: 3200,
  },
  {
    id: 3,
    icon_name: "wallet-money",
    name: "Crypto Wallet",
    balance: 8420,
    weekly_profit: -230,
    monthly_profit: -850,
    yearly_profit: 90,
  },
  {
    id: 4,
    icon_name: "wallet",
    name: "Emergency Fund",
    balance: 12000,
    weekly_profit: 0,
    monthly_profit: 0,
    yearly_profit: 0,
  },
  {
    id: 5,
    icon_name: "chart-square",
    name: "Stock Portfolio",
    balance: 45700,
    weekly_profit: 2400,
    monthly_profit: 1180,
    yearly_profit: 5600,
  },
  {
    id: 6,
    icon_name: "bolt",
    name: "Trading Account",
    balance: 6320,
    weekly_profit: -420,
    monthly_profit: -175,
    yearly_profit: -85,
  },
  {
    id: 7,
    icon_name: "users-group-rounded",
    name: "Business Revenue",
    balance: 18250,
    weekly_profit: 950,
    monthly_profit: -300,
    yearly_profit: 120,
  },
  {
    id: 8,
    icon_name: "widget",
    name: "Travel Savings",
    balance: 125.75,
    weekly_profit: 12,
    monthly_profit: -4,
    yearly_profit: 35,
  },
  {
    id: 9,
    icon_name: "widget",
    name: "Travel Savings",
    balance: 125.75,
    weekly_profit: 12,
    monthly_profit: -4,
    yearly_profit: 35,
  },
  {
    id: 10,
    icon_name: "widget",
    name: "Travel Savings",
    balance: 125.75,
    weekly_profit: 12,
    monthly_profit: -4,
    yearly_profit: 35,
  },
  {
    id: 11,
    icon_name: "widget",
    name: "Travel Savings",
    balance: 125.75,
    weekly_profit: 12,
    monthly_profit: -4,
    yearly_profit: 35,
  },
  {
    id: 12,
    icon_name: "widget",
    name: "Travel Savings",
    balance: 125.75,
    weekly_profit: 12,
    monthly_profit: -4,
    yearly_profit: 35,
  },
  {
    id: 13,
    icon_name: "widget",
    name: "Travel Savings",
    balance: 125.75,
    weekly_profit: 12,
    monthly_profit: -4,
    yearly_profit: 35,
  },
  {
    id: 14,
    icon_name: "shop",
    name: "Online Store",
    balance: 58200,
    weekly_profit: 3200,
    monthly_profit: 1450,
    yearly_profit: 8200,
  },
];

//Header default data
const tempHeaderContent = [
  {
    title: "Icon",
    Icon: <WidgetIcon size={16} />,
    type: "primary",
  },
  {
    title: "Title",
    Icon: ChartSquareIcon,
    type: "secondary",
    to: "title",
    paramName: "sortBy",
  },
  {
    title: "Amount",
    Icon: WalletMoneyIcon,
    type: "secondary",
    to: "amount",
    paramName: "sortBy",
  },
  {
    title: "Yearly",
    Icon: CalendarMarkIcon,
    type: "secondary",
    to: "yearly",
    paramName: "period",
  },
  {
    title: "Monthly",
    Icon: CalendarMinimalisticIcon,
    type: "secondary",
    to: "monthly",
    paramName: "period",
  },
  {
    title: "Weekly",
    Icon: CalendarIcon,
    type: "secondary",
    to: "weekly",
    paramName: "period",
  },
  {
    title: "Actions",
    Icon: <MenuDotsVerticalIcon size={16} />,
    type: "primary",
  },
];

// What icon should be displayed in the rows
const iconMap = {
  "shop": ShopIcon,
  "cart-large": CartLargeIcon,
  "chart-square": ChartSquareIcon,
  "graph-up": GraphUpIcon,
  "wallet-money": WalletMoneyIcon,
  "database": DatabaseIcon,
  "users-group-rounded": UsersGroupRoundedIcon,
  "buildings": BuildingsIcon,
  "target": TargetIcon,
  "cloud": CloudIcon,
  "cpu": CpuIcon,
};

//Base classes
const baseClasses = {
  td: `
  flex flex-row
  items-center 
  h-8
  `,

  secondTd: `
  flex flex-row
  items-center 
  h-8
  border-r 
  justify-center
  text-secondary-500
  border-secondary-500/10
  dark:border-primary-100/10 dark:text-primary-100
  `,

  span: ` 
  flex flex-row
  items-center justify-center
  `,

  table: `
  overflow-hidden
  flex flex-5 flex-col
  w-full
  gap-4
  pb-4 pl-4
  pr-9
  
  `,

  tbody: `
  overflow-y-auto
  flex flex-1 flex-col
  min-h-0
  gap-4
  `,

  theadTr: `
  grid
  items-center justify-center
  px-2 py-5
  `,

  theadTrFirstTd: `
  first:border-r last:justify-end
  border-secondary-500
  dark:border-secondary-100/50
  `,

  theadTrSecondTd: `
  justify-center
  border-r
  border-secondary-500
  dark:border-secondary-100
  `,

  iconsDiv: `
  flex
  items-center justify-end
  gap-1
  pr-6
  `,

  tdIcon: `
  text-shadow-secondary-500
  dark:text-primary-100
  `,
};

//Make the context throw and error when used outside of the bound
function useTableContext() {
  const context = useContext(TableContext);

  if (!context) {
    throw new Error("You used form context out of the bound.");
  }
  return context;
}

//Table component just act as a hub the data will come here and get used in other parts
function Table({
  data = testData,
  headerContent = tempHeaderContent,
  children,
}) {
  return (
    //2)Provide the value
    <TableContext.Provider value={{ data, headerContent }}>
      <table className={baseClasses.table}>{children}</table>
    </TableContext.Provider>
  );
}

function TableBody({ children }) {
  //Component itself
  return <tbody className={baseClasses.tbody}>{children}</tbody>;
}

function TableHeader() {
  const { headerContent } = useTableContext();

  //Error boundry

  return (
    <thead>
      <tr
        className={`
          ${baseClasses.theadTr}
          ${"grid-cols-" + headerContent.length}
        `}
      >
        {headerContent.map((content) => {
          const isPrimary = content.type === "primary";

          return (
            <td
              key={content.title}
              className={`
                ${isPrimary ? baseClasses.theadTrFirstTd : baseClasses.theadTrSecondTd}
                ${baseClasses.td}
              `}
            >
              {isPrimary ? (
                <Button disabled={true} isTypeInverse token="sm">
                  {content.title}
                  {content.Icon}
                </Button>
              ) : (
                <NavigationButton
                  paramName={content.paramName}
                  content={content}
                  defaultValue={
                    content.paramName === "sortBy" ? "title" : "weekly"
                  }
                />
              )}
            </td>
          );
        })}
      </tr>
    </thead>
  );
}

const TableCell = memo(function TableCell({ item, children }) {
  //Destructure the item object
  const {
    icon_name,
    name,
    current_amount,
    data: { status, message },
    yearly_profit,
    weekly_profit,
    monthly_profit,
  } = item;

  //Choose the icon base on the item icon_name
  const Icon = iconMap[icon_name] ?? WidgetIcon;

  const hasError = status === "error" ? true : false;

  //Component itself
  return (
    <>
      <td
        className={`
          justify-start
          ml-4
          ${baseClasses.secondTd}
        `}
      >
        {hasError ? (
          <CustomTooltip message={message} place="right" />
        ) : (
          <Icon
            size={16}
            className={baseClasses.tdIcon}
            secondaryColor="var(--color-accent-100)"
            secondaryOpacity={1}
          />
        )}
      </td>

      <td
        className={`
          ${baseClasses.secondTd}
        `}
      >
        {name}
      </td>

      <td
        className={`
          ${baseClasses.secondTd}
        `}
      >
        {current_amount === 0 || hasError ? 0 : current_amount}
      </td>

      <td
        className={`
          ${baseClasses.secondTd}
        `}
      >
        {yearly_profit === 0 || hasError ? (
          0
        ) : yearly_profit > 0 ? (
          <span
            className={`
              text-success-400
              ${baseClasses.span}
            `}
          >
            <AltArrowUpIcon size={9} color="var(--color-success-400)" />
            {yearly_profit}
          </span>
        ) : (
          <span
            className={`
              text-destructive-400
              ${baseClasses.span}
            `}
          >
            <AltArrowDownIcon size={9} color="var(--color-destructive-400)" />
            {Math.abs(yearly_profit)}
          </span>
        )}
      </td>

      <td
        className={`
          justify-center
          text-secondary-500
          dark:text-primary-100
          ${baseClasses.secondTd}
        `}
      >
        {monthly_profit === 0 || hasError ? (
          0
        ) : monthly_profit > 0 ? (
          <span
            className={`
              text-success-400
              ${baseClasses.span}
            `}
          >
            <AltArrowUpIcon size={9} color="var(--color-success-400)" />
            {monthly_profit}
          </span>
        ) : (
          <span
            className={`
              text-destructive-400
              ${baseClasses.span}
            `}
          >
            <AltArrowDownIcon size={9} color="var(--color-destructive-400)" />
            {Math.abs(monthly_profit)}
          </span>
        )}
      </td>

      <td
        className={`
          justify-center
          text-secondary-500
          dark:text-primary-100
          ${baseClasses.secondTd}
        `}
      >
        {weekly_profit === 0 || hasError ? (
          0
        ) : weekly_profit > 0 ? (
          <span
            className={`
              text-success-400
              ${baseClasses.span}
            `}
          >
            <AltArrowUpIcon size={9} color="var(--color-success-400)" />
            {weekly_profit}
          </span>
        ) : (
          <span
            className={`
              text-destructive-400
              ${baseClasses.span}
            `}
          >
            <AltArrowDownIcon size={9} color="var(--color-destructive-400)" />
            {Math.abs(weekly_profit)}
          </span>
        )}
      </td>
      <td>
        <div className={baseClasses.iconsDiv}>{children}</div>
      </td>
    </>
  );
});

function TableFooter({ children }) {
  //Maybe in the feature we added some pagination but not now
  return <tfoot>{children}</tfoot>;
}

Table.TableHeader = TableHeader;
Table.TableBody = TableBody;
Table.TableFooter = TableFooter;
Table.TableCell = TableCell;

export default Table;

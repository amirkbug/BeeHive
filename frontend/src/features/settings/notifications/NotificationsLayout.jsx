import CheckBoxesForm from "./CheckBoxesForm";
import InnerLoading from "../../../pages/InnerLoading";
import NoData from "../../../ui/organs/NoData";

import {
  BellIcon,
  ChartSquareIcon,
  LetterIcon,
  ShieldWarningIcon,
} from "@solar-icons/react/line-duotone";
import { useNotifications } from "./utils/useNotifications";

const notificationGroups = [
  {
    id: "email",
    title: "Email Notifications",
    Icon: LetterIcon,
    options: [
      {
        key: "receive_email_notifications",
        name: "Receive email notifications",
      },
      {
        key: "weekly_summary_report",
        name: "Weekly summary report",
      },
      {
        key: "monthly_analytics_report",
        name: "Monthly analytics report",
      },
      {
        key: "product_updates",
        name: "Product updates",
      },
      {
        key: "security_alerts",
        name: "Security alerts",
      },
    ],
  },
  {
    id: "in-app",
    title: "In-App Notifications",
    Icon: BellIcon,
    options: [
      {
        key: "kpi_updates",
        name: "KPI updates",
      },
      {
        key: "data_import_completed",
        name: "Data import completed",
      },
      {
        key: "data_export_completed",
        name: "Data export completed",
      },
      {
        key: "system_announcements",
        name: "System announcements",
      },
      {
        key: "error_notifications",
        name: "Error notifications",
      },
    ],
  },
  {
    id: "reports",
    title: "Reports",
    Icon: ChartSquareIcon,
    options: [
      {
        key: "daily_report",
        name: "Daily report",
      },
      {
        key: "weekly_report",
        name: "Weekly report",
      },
      {
        key: "monthly_report",
        name: "Monthly report",
      },
    ],
  },
  {
    id: "alerts",
    title: "Alerts",
    Icon: ShieldWarningIcon,
    options: [
      {
        key: "failed_data_sync",
        name: "Failed data sync",
      },
      {
        key: "missing_data",
        name: "Missing data",
      },
      {
        key: "account_security_alerts",
        name: "Account security alerts",
      },
      {
        key: "unusual_kpi_changes",
        name: "Unusual KPI changes",
      },
    ],
  },
];

const baseClasses = {
  errorSection: `
  overflow-y-auto
  flex flex-col
  w-full h-full
  justify-center
  items-center
  `,

  section: `
    overflow-y-auto
    flex flex-col
    w-full h-full
    gap-20
    px-4
    pb-4
  `,
};

function NotificationsLayout() {
  const { data, isPending, error } = useNotifications();

  if (isPending) {
    return <InnerLoading />;
  }

  if (error || !data) {
    return (
      <section className={baseClasses.errorSection}>
        <NoData
          title="Unable to Load Notification Settings"
          description="We couldn't retrieve your notification preferences. Please make sure your email address is verified and your internet connection is stable, then try again."
          Icon={BellIcon}
        />
      </section>
    );
  }

  return (
    <section className={baseClasses.section}>
      {notificationGroups.map((group) => (
        <CheckBoxesForm
          key={group.id}
          options={group.options.map((option) => ({
            ...option,
            enabled: data[option.key],
          }))}
          title={group.title}
          Icon={group.Icon}
        />
      ))}
    </section>
  );
}

export default NotificationsLayout;

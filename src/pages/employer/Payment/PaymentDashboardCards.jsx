import { DashboardCard } from "../DashboardCard";
import { formatToNaira } from "../../../utils/date-formatter";

const PaymentDashboardCards = ({ dashboardData }) => (
  <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
    <DashboardCard
      bg="bg-[#DDE7C7]"
      title="Escrow Balance"
      number={formatToNaira(dashboardData.balance)}
      percent={`${dashboardData.balance_change >= 0 ? "+" : ""}${dashboardData.balance_change}%`}
      icon="/images/dollar.png"
      numberColor="text-[#466804]"
      iconColor="bg-primary-40"
      percentColor={
        dashboardData.balance_change >= 0
          ? "text-[#007128]"
          : "text-[#E52A25]"
      }
    />
    <DashboardCard
      bg="bg-[#D7E6E6]"
      title="Pending Approvals"
      number={dashboardData.pending_approvals}
      percent={`${dashboardData.pending_approvals_change >= 0 ? "+" : ""}${dashboardData.pending_approvals_change}%`}
      icon="/images/trade.png"
      numberColor="text-[#3B6768]"
      iconColor="bg-secondary-50"
      percentColor={
        dashboardData.pending_approvals_change >= 0
          ? "text-[#007128]"
          : "text-[#E52A25]"
      }
    />
    <DashboardCard
      bg="bg-[#8DD7A3]"
      title="Ongoing Projects"
      titleColor="text-[#00230C]"
      number={dashboardData.ongoing_projects}
      percent={`${dashboardData.ongoing_projects_change >= 0 ? "+" : ""}${dashboardData.ongoing_projects_change}%`}
      icon="/images/dashboardStar.svg"
      numberColor="text-[#003B12]"
      percentColor={
        dashboardData?.ongoing_projects_change >= 0
          ? "text-[#007128]"
          : "text-[#E52A25]"
      }
    />
    <DashboardCard
      bg="bg-[#C6ECCF]"
      title="Completed Projects"
      number={dashboardData.disputed_payments}
      percent={`+${dashboardData.disputed_payments_change}%`}
      icon="/images/danger.png"
      numberColor="text-[#008C3C]"
      iconColor="bg-success-30"
      percentColor={
        dashboardData.disputed_payments_change >= 0
          ? "text-[#007128]"
          : "text-[#E52A25]"
      }
    />
  </div>
);

export default PaymentDashboardCards;

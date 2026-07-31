import { FaFileInvoiceDollar } from "react-icons/fa";
import ServiceSection from "./serviesection";

<ServiceSection
  badge="bg-indigo-100 text-indigo-700"
  title="Tax Preparation Support"
  description="We assist eligible individuals and businesses with tax preparation and filing support, helping simplify tax reporting and document management."
  icon={FaFileInvoiceDollar}
  gradient="bg-gradient-to-br from-indigo-700 to-blue-600"
  buttonColor="text-indigo-700"
  hoverColor="bg-indigo-50"
  iconColor="text-indigo-600"
  items={[
    "Individual tax preparation",
    "Business tax preparation",
    "Electronic tax filing where available",
    "Tax document organization",
  ]}
/>
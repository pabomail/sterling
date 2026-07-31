// import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import Features from "./components/features";
import About from "./components/about";
import Services from "./components/services";
import EmployeePaymentServices from "./components/employee";
import CheckPrintingMailing from "./components/CheckPrintingMailing";
import ServiceSection from "./components/serviesection";
   import { FaFileInvoiceDollar, FaFolderOpen, FaUniversity } from "react-icons/fa";
import DigitalAssetServices from "./components/digital";
import WhyChoose from "./components/whychoose";
import MissionVision from "./components/mission";
import Contact from "./components/contact";
// import Footer from "./components/footer";


const HomePage = () => {
  return (
   <section>
 <Hero />
      <div className="mt-[100px]"></div>
      <Features/>
      <About/>
      <Services/>
      <EmployeePaymentServices/>
      <CheckPrintingMailing/>

<ServiceSection
  badge="bg-orange-100 text-orange-700"
  title="Business Payment Solutions"
  description="We help businesses manage outgoing payments quickly and efficiently."
  icon={FaUniversity}
  gradient="bg-gradient-to-br from-orange-600 to-amber-500"
  buttonColor="text-orange-600"
  hoverColor="bg-orange-50"
  iconColor="text-orange-500"
  items={[
    "Accounts payable support",
    "Vendor payment coordination",
    "Scheduled payment processing",
    "Payment tracking",
  ]}
/>

<ServiceSection
  badge="bg-indigo-100 text-indigo-700"
  title="Tax Preparation Support"
  description="We assist eligible individuals and businesses with tax preparation and filing support, helping simplify tax reporting and document management."
  icon={FaFileInvoiceDollar }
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
<ServiceSection
  badge="bg-slate-200 text-slate-700"
  title="Financial Document Processing"
  description="We help businesses organize and process important financial documents efficiently while maintaining accuracy and secure document handling."
  icon={FaFolderOpen}
  gradient="bg-gradient-to-br from-slate-700 to-slate-500"
  buttonColor="text-slate-700"
  hoverColor="bg-slate-100"
  iconColor="text-slate-600"
  items={[
    "Financial record preparation",
    "Business documentation",
    "Secure document handling",
  ]}
/>

<DigitalAssetServices/>
<WhyChoose/>
<MissionVision/>
<Contact/>
   </section>
  );
};

export default HomePage;
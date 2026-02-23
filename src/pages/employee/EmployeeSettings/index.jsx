/* eslint-disable react/prop-types */
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useGetProfileQuery } from "../../../redux/profileSlice";
import { useUpdateProfileMutation } from "../../../redux/profileSlice";
import EmployeeUpperLayout from "../../../components/EmployeeUpperLayout";
import NotificationSettings from "./NotificationSettings";
import PrivacyAndSecurity from "./PrivacyAndSecurity";
import Faq from "./Faq";
import { TAB_NAMES, TAB_CLASSES } from "./constants";

const EmployeeSettings = () => {
  const { data: profileData } = useGetProfileQuery();
  const [updateProfile] = useUpdateProfileMutation();

  return (
    <div className="mb-8 flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit md:px-[1rem]">
      <EmployeeUpperLayout />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        toastClassName="rounded-lg  font-medium"
        progressClassName=""
      />

      <Tabs defaultIndex={0} className="flex h-auto w-full flex-col gap-[2rem]">
        <TabList className="flex h-auto w-full flex-row gap-[0.5rem] md:flex-row md:justify-between md:gap-[2rem]">
          {TAB_NAMES.map((name) => (
            <Tab
              key={name}
              selectedClassName={TAB_CLASSES.selected}
              className={TAB_CLASSES.base}
            >
              {name}
            </Tab>
          ))}
        </TabList>

        <TabPanel>
          <NotificationSettings
            profileData={profileData}
            updateProfile={updateProfile}
          />
        </TabPanel>

        <TabPanel>
          <PrivacyAndSecurity
            profileData={profileData}
            updateProfile={updateProfile}
          />
        </TabPanel>

        <TabPanel>
          <Faq />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default EmployeeSettings;

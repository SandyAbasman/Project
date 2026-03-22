/* eslint-disable react/prop-types */
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { useGetProfileQuery } from "../../../redux/profileSlice";
import { useUpdateProfileMutation } from "../../../redux/profileSlice";
import Upperlayout from "../../../components/Upperlayout";
import NotificationSettings from "./NotificationSettings";
import PrivacyAndSecurity from "./PrivacyAndSecurity";
import Faq from "./Faq";
import { TAB_NAMES, TAB_CLASSES } from "../../employee/EmployeeSettings/constants";

const Settings = () => {
  const { data: profileData } = useGetProfileQuery();
  const [updateProfile] = useUpdateProfileMutation();

  return (
    <div className="mb-8 flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      <Upperlayout />

      <Tabs defaultIndex={0} className="flex h-auto w-full flex-col gap-[2rem]">
        <TabList className="mb-0 flex w-full min-w-0 flex-row flex-nowrap items-center gap-2 overflow-x-auto pb-2 sm:gap-3">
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

export default Settings;

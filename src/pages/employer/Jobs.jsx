import { Plus } from "lucide-react";
import Button from "../../components/Button";
import Search from "../../components/Search";
import { TextInput } from "../../components/InputField";
import { Formik, Form } from "formik";


export default function Jobs() {


  return (
    <div className="flex h-auto w-full flex-col items-start gap-[1.69rem] bg-inherit">
      {/* upper level */}
      <div className="flex h-auto w-full flex-row items-start justify-between self-stretch bg-white p-[1rem]">
        {/* search bar */}
        <div className="w-2/3">
          <Search />
        </div>

        <div className="flex h-auto w-1/3 flex-row items-center justify-center gap-[1.5rem]">
          <Button className="flex gap-[0.62rem] border border-primary-40 bg-white text-primary-40">
            <img src="/images/plus.svg" alt="" />
            Post a Job
          </Button>

          <div>
            <p className="text-Medium-Body-Large text-primary-10">Blog</p>
          </div>

          <div className="relative h-fit w-fit">
            <img src="/images/bell.svg" className="h-[1.5rem] w-[1.55563rem]" />
            <span className="absolute -right-[7px] -top-[4px] flex h-[0.9375rem] w-[0.97225rem] flex-shrink-0 flex-col items-center justify-center rounded-[6.25rem] bg-accent-60 p-[0.625rem] text-center text-Medium-Body-Small text-white">
              0
            </span>
            {/* notification count */}
          </div>
        </div>
      </div>

      {/* page title  */}
      <div className="flex h-auto w-full flex-row items-center justify-between">
        <div className="item-start flex flex-shrink-0 flex-col gap-[0.6875rem]">
          <h2 className="text-Semi-bold-Headline-Medium text-primary-10">
            My Jobs
          </h2>
          <p className="text-Regular-Body-Large text-neutral-40">
            Manage your job postings and create new opportunies
          </p>
        </div>

        <div>
          <Button className="flex">
            <span>
              <Plus />
            </span>
            Create New Job
          </Button>
        </div>
      </div>

      <div className="flex h-auto w-full flex-col items-start gap-[1.5rem] rounded-[1rem] border border-neutral-80 p-[2rem]">
        {/* form label */}
        <h2 className="text-Semi-bold-Title-Large text-primary-10">
          Create New Job Posting
        </h2>

        <div>
          {/* form  */}
        
        </div>
      </div>
    </div>
  );
}

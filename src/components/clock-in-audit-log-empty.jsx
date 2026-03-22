import { Clock3, Plus } from "lucide-react";
import Button from "./Button";
import { Link } from "react-router";

export default function EmptyClockInAuditLog() {
    return (
        <div className="mt-8 min-h-screen rounded-xl bg-secondary-95 p-4 md:p-8">
            <div className="mx-auto max-w-4xl">
                {/* Header Section */}
                <div className="mb-6 md:mb-8">
                    <div className="mb-2 flex items-center gap-2 md:mb-3 md:gap-3">
                        <Clock3 className="h-4 w-4 shrink-0 text-PrimaryColor md:h-5 md:w-5" />
                        <h1 className="text-Semi-bold-Title-Medium text-neutral-20 md:text-Semi-bold-Headline-Medium">Clock-In Audit Log</h1>
                    </div>
                    <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                        All employee arrival times are captured and logged, regardless of approval status, for comprehensive audit
                        trails.
                    </p>
                </div>

                {/* Main Content Area */}
                <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white p-6 md:p-12">
                    <div className="mx-auto max-w-md space-y-4 text-center">
                        {/* Illustration */}
                        <div className="mb-6 md:mb-8">
                            <img
                                src="/images/clockin.svg"
                                alt="Person with computer and charts illustration"
                                className=" mx-auto object-contain"
                            />
                        </div>

                        {/* Content */}
                        <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">Clock-In Audit Log</h2>
                        <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                            You do not have a clock-in log yet. Your clock-in audit log will appear here when you hire a talent.
                        </p>

                        {/* Post Jobs Button */}
                        <Link to="/employer/createjobs">
                            <Button className="mx-auto mt-4 flex items-center gap-2 text-Medium-Body-Medium text-primary-100 md:text-Medium-Body-Large">
                                <Plus />
                                Post Jobs
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

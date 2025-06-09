import { Clock3, Plus } from "lucide-react";
import Button from "./Button";
import { Link } from "react-router";

export default function EmptyClockInAuditLog() {
    return (
        <div className="bg-secondary-95 rounded-xl min-h-screen p-8 mt-8">
            <div className="max-w-4xl mx-auto">
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-3">
                        <Clock3 className="h-5 w-5 text-PrimaryColor" />
                        <h1 className="text-Semi-bold-Headline-Medium text-neutral-20">Clock-In Audit Log</h1>
                    </div>
                    <p className="text-Regular-Body-Large text-neutral-40">
                        All employee arrival times are captured and logged, regardless of approval status, for comprehensive audit
                        trails.
                    </p>
                </div>

                {/* Main Content Area */}
                <div className="bg-white rounded-2xl border-2 border-dashed border-gray-300 p-12">
                    <div className="text-center max-w-md mx-auto space-y-4">
                        {/* Illustration */}
                        <div className="mb-8">
                            <img
                                src="/images/clockin.svg"
                                alt="Person with computer and charts illustration"
                                className=" mx-auto object-contain"
                            />
                        </div>

                        {/* Content */}
                        <h2 className="text-primary-10 text-Semi-bold-Title-Large">Clock-In Audit Log</h2>
                        <p className="text-neutral-40 text-Regular-Body-Large">
                            You do not have a clock-in log yet. Your clock-in audit log will appear here when you hire a talent.
                        </p>

                        {/* Post Jobs Button */}
                        <Link to="/employer/createjobs">
                            <Button className="flex items-center text-primary-100 gap-2 text-Medium-Body-Large mx-auto mt-4">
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

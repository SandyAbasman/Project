import { Clock3, Plus } from "lucide-react";
import Button from "./Button";

export default function ClockInAuditLog() {
    return (
        <div className="bg-gray-50 min-h-screen p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header Section */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-PrimaryColor rounded-full flex items-center justify-center">
                            <Clock3 className="h-5 w-5 text-primary-100" />
                        </div>
                        <h1 className="text-Semi-bold-Headline-Medium text-neutral-20">Clock-In Audit Log</h1>
                    </div>
                    <p className="text-gray-600 text-base">
                        All employee arrival times are captured and logged, regardless of approval status, for comprehensive audit
                        trails.
                    </p>
                </div>

                {/* Main Content Area */}
                <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-12">
                    <div className="text-center max-w-md mx-auto">
                        {/* Illustration */}
                        <div className="mb-8">
                            <img
                                src="/images/clockin.svg"
                                alt="Person with computer and charts illustration"
                                className="w-32 h-32 mx-auto object-contain"
                            />
                        </div>

                        {/* Content */}
                        <h2 className="text-xl font-semibold text-gray-900 mb-4">Clock-In Audit Log</h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            You do not have a clock-in log yet. Your clock-in audit log will appear here when you hire a talent.
                        </p>

                        {/* Post Jobs Button */}
                        <Button className="flex items-center gap-2 text-Medium-Body-Large">
                            <Plus />
                            Post Jobs
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

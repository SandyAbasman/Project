import { Search, Plus } from "lucide-react";
import Button from "../Button"; 
import { Link } from "react-router";

export default function EmployeeEmptyClockInAuditLog() {
    return (
        
            <div className="!mt-24">
                <div className="rounded-lg border-2 border-dashed border-gray-300 bg-white p-6 md:p-12">
                    <div className="space-y-4 text-center">                        
                        <div className="mb-6 md:mb-8">
                            <img
                                src="/images/clockin.svg"
                                alt="Person with computer and charts illustration"
                                className=" mx-auto object-contain"
                            />
                        </div>                        
                        <h2 className="text-Semi-bold-Title-Medium text-primary-10 md:text-Semi-bold-Title-Large">Clock-In Audit Log</h2>
                        <p className="text-Regular-Body-Medium text-neutral-40 md:text-Regular-Body-Large">
                            You do not have a clock-in history yet. When you do, it will appear here.
                        </p>                        
                        <Link to="/employee/searchjobs">
                            <Button className="mx-auto mt-4 flex items-center gap-2 text-Medium-Body-Medium text-primary-100 md:text-Medium-Body-Large">
                                <Search />
                                Find Jobs
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
    )
}

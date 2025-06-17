import { Search, Plus } from "lucide-react";
import Button from "../Button"; 
import { Link } from "react-router";

export default function EmployeeEmptyClockInAuditLog() {
    return (
        
            <div className="!mt-24">
                <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-12">
                    <div className="text-center  space-y-4">                        
                        <div className="mb-8">
                            <img
                                src="/images/clockin.svg"
                                alt="Person with computer and charts illustration"
                                className=" mx-auto object-contain"
                            />
                        </div>                        
                        <h2 className="text-primary-10 text-Semi-bold-Title-Large">Clock-In Audit Log</h2>
                        <p className="text-neutral-40 text-Regular-Body-Large">
                            You do not have a clock-in history yet. When you do, it will appear here.
                        </p>                        
                        <Link to="/employee/searchjobs">
                            <Button className="flex items-center text-primary-100 gap-2 text-Medium-Body-Large mx-auto mt-4">
                                <Search />
                                Find Jobs
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
    )
}

import { useState } from "react"
import { Modal } from "../payment-history/modal"
import { Button } from "../payment-history/button"
import { Input } from "../payment-history/input"

const CreateInvoiceModal = ({ isOpen, onClose }) => {
    const [invoiceForm, setInvoiceForm] = useState({
        description: "",
        amount: ""
    })

    const handleInvoiceCreation = () => {
        setTimeout(() => {
            onClose()
        }, 2000)
    }
    const handleCancel = () => {
        setTimeout(() => {
            onClose()
        }, 1000)
    }
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Create New Invoice">
            <div className="space-y-6">

                <div className="space-y-8">
                    <div>
                        <label htmlFor="description" className="block text-neutral-20 text-Regular-Body-Large mb-1">
                            Description<sup>*</sup>
                        </label>
                        <textarea
                        placeholder="Enter invoice description"
                           className="w-full border rounded-md p-3"
                            value={invoiceForm.description}
                            onChange={(e) => setInvoiceForm((prev) => ({ ...prev, description: e.target.value }))}
                        />
                    </div>


                    <div>
                        <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                            Amount (₦) <sup>*</sup>
                        </label>
                        <Input
                           placeholder="Enter amount in Naira"
                            value={invoiceForm.expiryDate}
                            onChange={(e) => setInvoiceForm((prev) => ({ ...prev, amount: e.target.value }))}
                        />
                    </div>


                </div>

                <div className="space-y-3 !mt-10">
                    <Button onClick={handleInvoiceCreation} className="w-full !rounded-full">
                        Create Invoice
                    </Button>
                    <Button variant="outline" onClick={handleCancel} className="w-full !bg-transparent !rounded-full">
                        Cancel
                    </Button>
                </div>
            </div>
        </Modal>
    )
}

export default CreateInvoiceModal
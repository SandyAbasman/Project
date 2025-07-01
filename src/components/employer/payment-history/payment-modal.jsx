

import { useState } from "react"
import { Modal } from "./modal"
import { Button } from "./button"
import { Input } from "./input"


export function PaymentModal({ isOpen, onClose, payment, onPaymentSuccess }) {
    const [paymentForm, setPaymentForm] = useState({
        cardNumber: "",
        expiryDate: "",
        cvv: "",
    })

    if (!payment) return null

    const formatAmount = (amount) => {
        return amount.toLocaleString()
    }

    const handleProcessPayment = () => {
        // Simulate payment processing
        setTimeout(() => {
            onPaymentSuccess(payment.id)
            setPaymentForm({ cardNumber: "", expiryDate: "", cvv: "" })
            onClose()
        }, 1000)
    }

    const handleCancel = () => {
        setPaymentForm({ cardNumber: "", expiryDate: "", cvv: "" })
        onClose()
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Process Payment">
            <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Payment for:</p>
                    <p className="font-semibold text-gray-900">{payment.job}</p>
                    <p className="text-2xl font-bold mt-2">₦{formatAmount(payment.amount)}</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-1">
                            Card Number
                        </label>
                        <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={paymentForm.cardNumber}
                            onChange={(e) => setPaymentForm((prev) => ({ ...prev, cardNumber: e.target.value }))}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                                Expiry Date
                            </label>
                            <Input
                                id="expiryDate"
                                placeholder="MM/YY"
                                value={paymentForm.expiryDate}
                                onChange={(e) => setPaymentForm((prev) => ({ ...prev, expiryDate: e.target.value }))}
                            />
                        </div>
                        <div>
                            <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-1">
                                CVV
                            </label>
                            <Input
                                id="cvv"
                                placeholder="123"
                                value={paymentForm.cvv}
                                onChange={(e) => setPaymentForm((prev) => ({ ...prev, cvv: e.target.value }))}
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <Button onClick={handleProcessPayment} className="w-full bg-green-600 hover:bg-green-700 text-white">
                        Pay ₦{formatAmount(payment.amount)}
                    </Button>
                    <Button variant="outline" onClick={handleCancel} className="w-full bg-transparent">
                        Cancel
                    </Button>
                </div>
            </div>
        </Modal>
    )
}

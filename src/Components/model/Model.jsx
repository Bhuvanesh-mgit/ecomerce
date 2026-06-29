import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';

export default function Modal({ name, address, pincode, phoneNumber, setName, setAddress, setPincode, setPhoneNumber, buyNow }) {
    let [isOpen, setIsOpen] = useState(false);

    function closeModal() {
        setIsOpen(false);
    }

    function openModal() {
        setIsOpen(true);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        buyNow();
        closeModal();
    };

    return (
        <>
            <div className="text-center rounded-lg text-white font-bold">
                <button
                    type="button"
                    onClick={openModal}
                    className="w-full bg-violet-600 hover:bg-violet-500 py-3 text-center rounded-xl text-white font-bold text-sm shadow-md transition-all active:scale-[0.98]"
                >
                    Proceed to Purchase
                </button>
            </div>

            <Transition appear show={isOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={closeModal}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-sm transform overflow-hidden rounded-2xl p-6 text-left align-middle shadow-2xl transition-all bg-white border border-gray-200 text-gray-900">
                                    <h3 className="text-xl font-bold mb-4 tracking-tight">Delivery Details</h3>
                                    
                                    <form onSubmit={handleSubmit} className="space-y-3.5">
                                        <div>
                                            <label htmlFor="modal-name" className="block mb-1 text-xs font-semibold text-gray-500">Full Name</label>
                                            <input 
                                                value={name} 
                                                onChange={(e) => setName(e.target.value)} 
                                                type="text" 
                                                id="modal-name" 
                                                className="w-full px-3 py-2 border border-gray-300 rounded-xl outline-none text-sm font-medium bg-gray-50 focus:border-violet-600 transition-colors" 
                                                required 
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="modal-address" className="block mb-1 text-xs font-semibold text-gray-500">Full Shipping Address</label>
                                            <input 
                                                value={address} 
                                                onChange={(e) => setAddress(e.target.value)} 
                                                type="text" 
                                                id="modal-address" 
                                                className="w-full px-3 py-2 border border-gray-300 rounded-xl outline-none text-sm font-medium bg-gray-50 focus:border-violet-600 transition-colors" 
                                                required 
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="modal-pincode" className="block mb-1 text-xs font-semibold text-gray-500">Pincode</label>
                                            <input 
                                                value={pincode} 
                                                onChange={(e) => setPincode(e.target.value)} 
                                                type="text" 
                                                pattern="[0-9]{6}"
                                                id="modal-pincode" 
                                                className="w-full px-3 py-2 border border-gray-300 rounded-xl outline-none text-sm font-medium bg-gray-50 focus:border-violet-600 transition-colors" 
                                                required 
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="modal-mobile" className="block mb-1 text-xs font-semibold text-gray-500">Mobile Number</label>
                                            <input 
                                                value={phoneNumber} 
                                                onChange={(e) => setPhoneNumber(e.target.value)} 
                                                type="tel" 
                                                pattern="[0-9]{10}"
                                                id="modal-mobile" 
                                                className="w-full px-3 py-2 border border-gray-300 rounded-xl outline-none text-sm font-medium bg-gray-50 focus:border-violet-600 transition-colors" 
                                                required 
                                            />
                                        </div>

                                        <div className="flex space-x-3 pt-3">
                                            <button 
                                                type="button" 
                                                onClick={closeModal} 
                                                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-xl font-bold text-sm transition-colors"
                                            >
                                                Cancel
                                            </button>
                                            <button 
                                                type="submit" 
                                                className="flex-1 bg-violet-600 hover:bg-violet-700 text-white py-2.5 rounded-xl font-bold text-sm transition-colors"
                                            >
                                                Order Now
                                            </button>
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
}
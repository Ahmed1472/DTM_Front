import React, { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import apiUrl from '../../../../url.config';
import axios from 'axios';
import { useServiceData } from '../../../../Hooks/useServiceData';
import StripeCardForm from './StripeCardForm';

const BookingModal = ({ isOpen, onClose }) => {
  const [shouldRender, setShouldRender] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isHomeVisit, setIsHomeVisit] = useState(true);
  const [step, setStep] = useState(1);
  const [bookedSlots, setBookedSlots] = useState([]);
  const { subServices, updatePrice, loading } = useServiceData();
  const [userInfo, setUserInfo] = useState({});
  const [userErrors, setUserErrors] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [requiresAdvance, setRequiresAdvance] = useState(false);
  const [cardInfo, setCardInfo] = useState({
    type: '',
    number: '',
    expiry: '',
    cvc: ''
  });
  const circumcision = subServices.find(s => s.key === 'Circumcision_Services');
  const halfPrice = circumcision ? Number(circumcision.price) / 2 : 0;

  useEffect(() => {
    let openTimeout, closeTimeout;
    if (isOpen) {
      setShouldRender(true);
      openTimeout = setTimeout(() => setVisible(true), 10);
    } else {
      setVisible(false);
      closeTimeout = setTimeout(() => setShouldRender(false), 300);
    }
    return () => {
      clearTimeout(openTimeout);
      clearTimeout(closeTimeout);
    };
  }, [isOpen]);


  const getEndTimeByService = (startTime, serviceName) => {
    const durations = {
      Vit_B12_Injections: 10,
      Cupping_Therapy: 45,
      Sports_Massage: 60,
      Chiropractic_Services: 60,
      Fit_To_Fly: 15,
      Travel_Vaccine: 10,
      All_Blood_Tests: 15,
      Sexual_Health_Screens: 15,
      Alcohol_and_Drug_Tests: 15,
      Exercise_ECG: 45,
      IV_Drip_Medical: 60,
      Circumcision_Services: 30,
    };

    const minutesToAdd = durations[serviceName.replace(/\s+/g, '_')] || 20;
    const [hours, minutes] = startTime.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes + minutesToAdd);
    return date.toTimeString().slice(0, 5);
  };

  const isOverlapping = (start1, end1, start2, end2) => {
    return start1 < end2 && start2 < end1;
  };

  const isTimeSlotAvailable = (start, end) => {
    return !bookedSlots.some(({ start: bookedStart, end: bookedEnd }) =>
      isOverlapping(start, end, bookedStart, bookedEnd)
    );
  };

  const validateUserInfoFields = () => {
    const errors = {};
    // Optionally add validation here
    setUserErrors(errors);
    return Object.values(errors).every((e) => !e);
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((prev) => ({ ...prev, [name]: value }));
    setUserErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleUserChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === 'service' && prev.startTime) {
        updated.endTime = getEndTimeByService(prev.startTime, value);
      }
      return updated;
    });
    setUserErrors((prev) => ({ ...prev, [name]: '' }));

    if (name === 'service') {
      const advanceService = ['Circumcision_Services'];
      const serviceKey = value.replace(/\s+/g, '_');
      const requires = advanceService.includes(serviceKey);
      setRequiresAdvance(requires);
      setPaymentMethod(requires ? 'card' : 'cash');
    }
  };

  const handleAddBooking = async () => {
    if (!validateUserInfoFields()) return;
    if (requiresAdvance && !validateCardInfo()) return;
    try {
      await axios.post(`${apiUrl}booking/BookingSave`, {
        ...userInfo,
        paymentMethod,
        cardInfo: requiresAdvance ? cardInfo : null,
      });
      setBookedSlots((prev) => [...prev, {
        start: userInfo.startTime,
        end: userInfo.endTime,
      }]);
      // Reset form
      setUserErrors({});
      setUserInfo({});
      setCardInfo({ number: '', expiry: '', cvc: '', type: '' });
      setStep(1);
      onClose();
    } catch (error) {
      console.error('Booking failed:', error);
    }
  };


  if (!shouldRender) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm transition-opacity duration-300">
      <div className={`relative border-2 border-white border-opacity-60 p-8 rounded-2xl shadow-xl w-full max-w-xl transform transition-all duration-300 ${visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4'} bg-white`}>
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-600 hover:text-red-500 text-lg transition">
          <FaTimes />
        </button>
        <h2 className="text-2xl font-bold text-center mb-6">{step === 1 ? 'Book Appointment' : 'Patient Info'}</h2>
        {step === 1 ? (
          <>
            {/* Visit Type */}
            <div className="mb-4 flex items-center justify-center gap-3 ">
              <span>Clinic Visit</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={!isHomeVisit} onChange={() => setIsHomeVisit(!isHomeVisit)} />
                <div className="w-14 h-7 bg-emerald-200 rounded-full peer peer-checked:bg-blue-500 transition-all"></div>
                <div className="absolute left-1 top-1 bg-white w-5 h-5 rounded-full shadow-md transition-all peer-checked:translate-x-7"></div>
              </label>
              <span>Home Visit</span>
            </div>
            {/* Location */}
            <div className="mb-4">
              <label className="block font-medium mb-1">Location</label>
              <select
                name="loction"
                value={userInfo.loction || ''}
                onChange={handleBookingChange}
                className="w-full px-4 py-2 border rounded"
              >
                {isHomeVisit ? (
                  <>
                    <option value="">Select Home Location</option>
                    <option value="Home_Visit1">Home Visit 1</option>
                  </>
                ) : (
                  <>
                    <option value="">Select Clinic</option>
                    <option value="Clinic_Visit">Clinic Visit</option>
                    <option value="Clinic_Visit2">Clinic 2</option>
                  </>
                )}
              </select>
            </div>
            {/* Service */}
            <div className="mb-4">
              <label className="block font-medium mb-1">Service</label>
              <select
                name="service"
                value={userInfo.service || ''}
                onChange={handleUserChange}
                className="w-full px-4 py-2 border rounded"
              >
                <option value="">Select Service</option>
                {subServices.map((s) => (
                  <option key={s.key} value={s.name}>{s.name}</option>
                ))}
              </select>
            </div>
            {/* Date & Time */}
            <div className="mb-4">
              <label className="block font-medium mb-1">Date</label>
              <input
                type="date"
                name="date"
                value={userInfo.date || ''}
                onChange={(e) => handleBookingChange(e)}
                className="w-full px-4 py-2 border rounded"
              />
            </div>
            {userInfo.date && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="mb-4">
                    <label className="block font-medium mb-1">Time</label>
                    <input
                      type="time"
                      name="startTime"
                      value={userInfo.startTime || ''}
                      onChange={(e) => {
                        const start = e.target.value;
                        const end = getEndTimeByService(start, userInfo.service || '');
                        if (!isTimeSlotAvailable(start, end)) {
                          setUserErrors({ ...userErrors, startTime: 'Time slot booked' });
                        } else {
                          setUserInfo({ ...userInfo, startTime: start, endTime: end });
                        }
                      }}
                      className="w-full px-4 py-2 border rounded"
                    />
                    {userErrors.startTime && <p className="text-red-500 text-sm">{userErrors.startTime}</p>}
                  </div>
                  {userInfo.endTime && (
                    <div className="mb-4">
                      <label className="block font-medium mb-1">End Time</label>
                      <input
                        type="time"
                        name="endTime"
                        value={userInfo.endTime}
                        readOnly
                        className="w-full px-4 py-2 bg-gray-100 border rounded"
                      />
                    </div>
                  )}
                </div>
              </>
            )}
            <div className="flex justify-end gap-4 mt-4">
              <button onClick={onClose} className="px-5 py-2 text-gray-700 border border-gray-400 rounded hover:bg-gray-100">Cancel</button>
              <button onClick={() => setStep(2)} className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Next</button>
            </div>
          </>
        ) : (
          <>
            {/* Patient Info */}
            <div className="grid grid-cols-2 gap-4">
              <input name="patienteName" value={userInfo.patienteName || ''} onChange={handleUserChange} placeholder="Patient Name" className="mb-2 w-full border px-4 py-2 rounded" />
              <input name="email" value={userInfo.email || ''} onChange={handleUserChange} placeholder="Email" className="mb-2 w-full border px-4 py-2 rounded" />
            </div>
            <input name="phoneNo" value={userInfo.phoneNo || ''} onChange={handleUserChange} placeholder="Phone No" className="mb-2 w-full border px-4 py-2 rounded" />
            <input name="address" value={userInfo.address || ''} onChange={handleUserChange} placeholder="Address" className="mb-2 w-full border px-4 py-2 rounded" />
            <textarea name="remarks" value={userInfo.remarks || ''} onChange={handleUserChange} placeholder="Remarks" className="mb-4 w-full border px-2 py-2 rounded h-14 resize-none" />
            {/* Payment (Card Only if Required) */}
            {requiresAdvance && (
              <div className="bg-gray-100 p-4 rounded mb-4">
                <h3 className="font-semibold mb-1">Advance Payment Required</h3>
                <p className="text-gray-700 mb-2">
                  You need to pay <span className="font-bold">£{halfPrice.toFixed(2)}</span> to confirm your booking.
                </p>
                <StripeCardForm
                  amount={halfPrice}
                  onSuccess={(paymentIntent) => {
                    console.log('Payment successful:', paymentIntent);
                    setPaymentMethod('card');
                    handleAddBooking();
                  }}
                />
              </div>
            )}

            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(1)} className="px-5 py-2 border text-gray-700 rounded hover:bg-gray-100">Back</button>
              <button onClick={handleAddBooking} className="px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700">Confirm</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
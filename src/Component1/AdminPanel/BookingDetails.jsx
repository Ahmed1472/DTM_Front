import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import apiUrl from '../../url.config';

const BookingDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                const res = await axios.get(`${apiUrl}booking/getbookingbyid/${id}`);
                setBooking(res.data.Booker);
            } catch (error) {
                console.error('Error fetching booking details:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchBooking();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-500">
                Loading booking details...
            </div>
        );
    }

    if (!booking) {
        return (
            <div className="min-h-screen flex items-center justify-center text-red-600 font-semibold">
                Booking not found.
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-BodyBg-0 p-6">
            <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-PrimaryColor-0">Booking Details</h1>
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-PrimaryColor-0 hover:bg-PrimaryColor-100 text-white px-5 py-2 rounded-md transition"
                    >
                        ← Back
                    </button>
                </div>
                <div>
                    <Detail label="Date" value={new Date(booking.date).toLocaleDateString('en-GB')} />
                </div>
                <div className="grid sm:grid-cols-2 gap-6 text-gray-700">
                    <Detail label="Patient Name" value={booking.patienteName} />
                    <Detail label="Phone Number" value={booking.phoneNo} />
                    <Detail label="Email" value={booking.email} />
                    <Detail label="Address" value={booking.address} />
                    <Detail label="Location" value={booking.loction} />
                    <Detail label="Service" value={booking.service} />
                    <Detail label="Start Time" value={booking.startTime} />
                    <Detail label="End Time" value={booking.endTime} />
                    <div className="sm:col-span-2">
                        <p className="text-sm text-gray-500 mb-1">Remarks</p>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-700">
                            {booking.remarks || 'No remarks provided.'}
                        </div>
                    </div>
                </div>  
            </div>
        </div>
    );
};

// Reusable detail block
const Detail = ({ label, value }) => (
    <div>
        <p className="text-sm text-gray-500 mb-1">{label}</p>
        <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-800 font-medium">
            {value || 'N/A'}
        </div>
    </div>
);

export default BookingDetails;

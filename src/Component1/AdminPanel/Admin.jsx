import React, { useEffect, useState } from 'react';
import { useServiceData } from '../../Hooks/useServiceData';
import axios from 'axios';
import apiUrl from '../../url.config';
import { FaEye } from 'react-icons/fa';
import logoImg from '/images/logo.png'
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
    const { subServices, updatePrice, loading } = useServiceData();
    const [activeSubServices, setActiveSubServices] = useState([]);
    const [selectedServiceName, setSelectedServiceName] = useState("");
    const [bookings, setBookings] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [fetchPrice, setFetchPrice] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const navigate = useNavigate();

    //Pagination//
    const itemsPerPage = 10;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFristItem = indexOfLastItem - itemsPerPage;
    const currentBooking = bookings.slice(indexOfFristItem, indexOfLastItem);

    const totalPages = Math.ceil(bookings.length / itemsPerPage);

    // all Bookings start//
    const fetchBookings = async () => {
        try {
            const res = await axios.get(`${apiUrl}booking/GetBooking`);
            setBookings(res.data.Booking);
        } catch (e) {
            console.error('Error fetching bookings:', e);
        }
    };
    const handleClick = async () => {
        await fetchBookings();
        setShowModal(true);
    };

    useEffect(() => {
        fetchBookings();
    }, []);
    return (
        <div className="flex min-h-screen bg-gray-100">
            <aside className="w-64 bg-BodyBg2-0 text-PrimaryColor-0 p-4">
                <img
                    src={logoImg}
                    draggable='false'
                    className='h-16 w-10/12 mb-6'
                />
                <nav className='gap-2 '>
                    <button className="w-full text-left py-2 px-4 rounded hover:bg-BodyBg-0 border-black border-b-[1px]">
                        Dashboard
                    </button>
                </nav>
            </aside>
            <div className="flex-1 flex flex-col">
                {/* Navbar */}
                <header className="bg-white shadow p-4 flex justify-between items-center">
                    <h1 className="text-xl font-semibold text-gray-700">Dashboard</h1>
                    <button
                        onClick={() => {
                            localStorage.removeItem('isAdmin');
                            window.location.href = '/admin/login';
                        }}
                        className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                    >
                        Logout
                    </button>
                </header>
                <section className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h3 className="text-lg font-semibold text-gray-700">Total Appointments</h3>
                        <p className="mt-2 text-2xl font-bold text-blue-700">120</p>
                    </div>
                    <div className="bg-white rounded-lg shadow p-6 cursor-pointer" onClick={handleClick}>
                        <h3 className="text-lg font-semibold text-gray-700">New Appointments</h3>
                        <p className="mt-2 text-2xl font-bold text-green-600">{bookings.length}</p>
                    </div>
                </section>
                <section className="p-6">
                    <div className="bg-white shadow-xl rounded-2xl p-6 border border-gray-200">
                        <h2 className="text-xl font-semibold text-gray-800 mb-4">Manage Service Prices</h2>
                        <div className="bg-gray-50 p-5 rounded-xl border border-dashed border-gray-300">
                            <div className="space-y-5">
                                {subServices.map((sub, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-col sm:flex-row justify-between items-center gap-3 border-b pb-2"
                                    >
                                        <span className="text-base font-semibold text-gray-700">{sub.name}</span>
                                        <div className="flex items-center">
                                            <span className="text-gray-600 mr-2">£</span>
                                            <input
                                                type="number"
                                                value={sub.price}
                                                onChange={(e) => updatePrice(sub.key, e.target.value)}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-700">New Appointments</h2>
                            <button
                                onClick={() => setShowModal(false)}
                                className="text-red-500 font-bold text-xl hover:text-red-700"
                            >
                                &times;
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="min-w-full border text-sm">
                                <thead className="bg-PrimaryColor-0 text-white">
                                    <tr>
                                        <th className="border px-4 py-2 text-left">Name</th>
                                        <th className="border px-4 py-2 text-left">Date</th>
                                        <th className="border px-4 py-2 text-left">Time</th>
                                        <th className="border px-4 py-2 text-left">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {currentBooking.length > 0 ? (
                                        currentBooking.map((booking, id) => (
                                            <tr key={id} className="hover:bg-gray-50">
                                                <td className="border px-4 py-2">{booking.patienteName || booking.name}</td>
                                                <td className="border px-4 py-2">{booking.date ? new Date(booking.date).toLocaleDateString('en-GB') : 'N/A'}</td>
                                                <td className="border px-4 py-2 text-center">{booking.startTime}</td>
                                                <button onClick={() => navigate(`/admin/booking/${booking._id}`)}>
                                                    <td className="border px-4 py-2"><FaEye /></td>
                                                </button>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="3" className="border px-4 py-2 text-center">
                                                No bookings available.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                            <div className="flex justify-between items-center mt-4">
                                <p className='text-sm font-semibold'>Total = {bookings.length}</p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                        disabled={currentPage === 1}
                                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
                                    >
                                        {'<'}
                                    </button>
                                    {[...Array(totalPages)].map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentPage(index + 1)}
                                            className={`px-3 py-1 rounded ${currentPage === index + 1 ? 'bg-blue-600 text-white' : 'bg-gray-100 hover:bg-gray-300'}`}
                                        >
                                            {index + 1}
                                        </button>
                                    ))}
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                        disabled={currentPage === totalPages}
                                        className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
                                    >
                                        {'>'}
                                    </button>
                                </div>
                            </div>

                            {/* <p className='text-right font-semibold '>Total = {bookings.length}</p> */}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPanel;




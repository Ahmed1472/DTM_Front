import React, { useEffect, useState } from 'react';
import MyMapComponent from '../../Shared/Map/map';
import './map.css';

const locations = [
    { name: "St Francis Road Blackburn", lat: 53.735475, lng: -2.515081 },
    { name: "Cheetham Hill Road Manchester", lat: 53.499744, lng: -2.238916 },
    { name: "Winstanley Street Wigan", lat: 53.537701, lng: -2.651981 },
    { name: "Warren st Fleetwood", lat: 53.923264, lng: -3.010711 },
    { name: "Upper Dean St", lat: 52.475760, lng: -1.894029 },
    { name: "57 Blythway Welwyn Garden City AL7 1DL", lat: 51.812827, lng: -0.194278 },
    { name: "Weatherby Road Luton LU4 8QS", lat: 51.891409, lng: -0.461785 },
];

const Map = () => {
    const [selectedLocation, setSelectedLocation] = useState(locations[0]);
    return (
        <div className='bg-BodyBg-0 px-2 lg:px-[30px]'>
            <section className='rounded-b-[30px] pt-[74px] pb-[54px]'>
                <div className='Container'>
                    <div className='grid gap-7 grid-cols-12 lg:items-center lg:justify-center'>
                        <div className='col-span-12 md:col-span-12 lg:col-span-5 bg-[#002570] p-9 mt-6 rounded-lg overflow-hidden'>
                            <div tabIndex={0} className="scroll-set max-h-[500px] overflow-y-auto overscroll-contain">
                                <ul className='border-b-2'>
                                    {locations.map((loc, index) => (
                                        <li className='text-white border-b-2 my-3 space-x-2 text-start'>
                                            <h4 className='text-2xl font-bold '
                                                key={index}
                                                onClick={() => setSelectedLocation(loc)}>{loc.name}</h4>
                                            <p className='py-[5px] text-sm'><span className='font-semibold pr-3'>Address:</span> {loc.name}</p>
                                            <p className='py-[5px] text-sm'><span className='font-semibold pr-3'>Contact:</span> 7351308730</p>
                                            <p className='py-[5px] text-sm'><span className='font-semibold pr-3'>Email:</span> info@drivethrumedicals.com</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <div className='col-span-12 md:col-span-12 lg:col-span-7'>
                            <MyMapComponent
                                lat={selectedLocation.lat}
                                lng={selectedLocation.lng}
                                label={selectedLocation.name}
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Map;

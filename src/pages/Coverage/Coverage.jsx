import React from 'react';
import BangladeshMap from './BangladeshMap';
import { useLoaderData } from 'react-router';
// import { useLoaderData } from 'react-router';
// import { useLoaderData } from 'react-router';

const Coverage = () => {
    const serviceCenters = useLoaderData();
    console.log(serviceCenters);

    return (
        <div className="App">
      <h1 className="text-2xl font-bold text-center my-4">🗺️We are available in 64 districts</h1>
      <BangladeshMap serviceCenters={serviceCenters} />
    </div>
    );
};

export default Coverage;
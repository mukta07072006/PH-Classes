import React from 'react';
import Hero from '../components/Home/Hero.jsx'
import Stats from '../components/Home/Stats.jsx'
import Trending from '../components/Home/Treding.jsx'

const Home = () => {
    return (
        <>
           <Hero/>
           <Stats/>
           <Trending/>
        </>
    );
};

export default Home;
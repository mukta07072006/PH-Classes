import React, { useState } from 'react';
import { ContextProvider } from './Contexts';

const Installed = ({children}) => {
    const [installedApp, setInstalledApp] = useState([]);
    const data = {
        installedApp,
        setInstalledApp,
    }
    return (
       <ContextProvider.Provider value={data}>{children}</ContextProvider.Provider>
    );
};

export default Installed;
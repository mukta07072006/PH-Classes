import React, { useContext } from 'react';
import { Link } from 'react-router';




const TrendingAppsCard = ({app, ind}) => {
    
    return (
        <div>
            <Link to={`/apps/${app.id}`} key={ind} className="card bg-base-100 w-70 border-1 border-gray-200">
                            <figure className=''>
                                <img
                                src={app.image}
                                alt="Icon" className='' />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">{app.title}</h2>
                                {/* <p>{app.description}</p> */}
                                <div className="card-actions flex justify-between">
                                <span>{app.downloads}</span>
                                <span>{app.ratingAvg}</span>
                                </div>
                            </div>
                            {/* <button onClick={setInstalledTrue} className='btn btn-primary'>Install Now</button> */}
                        </Link>
        </div>
    );
};

export default TrendingAppsCard;
import React, { use } from 'react';
import './countries.css'
import Country from '../Country/Country';

const Countries = ({countriesPromise}) => {
    const countriesData = use(countriesPromise);
    const countries = countriesData.countries
   
    
    return (
        <div>
            <h4>This is a masum billah: {countries.length}</h4>
           <div className='countries'>
             {
                countries.map(country => <Country country={country}></Country>)
            }
           </div>
        </div>
    );
};

export default Countries;
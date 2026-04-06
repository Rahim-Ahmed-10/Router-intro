import React from 'react';
import Cousin from './Cousin';

const Uncle = () => {
    return (
        <div>
            <h2>Uncle</h2>
            <section className='flex'>
                <Cousin name={'Talha'}></Cousin>
                <Cousin name={'Masud'}></Cousin>
            </section>
        </div>
    );
};

export default Uncle;
import React from 'react';
import Special from './Special';
import Friend from './Friend';

const Cousin = ({name, asset}) => {
    return (
        <div>
            <h2>{name}</h2>
            {
                name === 'Ahmoed' && <Special asset={asset}></Special>
            }
{/* 
            {
                name === 'Talha' && <Special></Special>
            } */}

            {
                name === "Sayda" && <Friend></Friend>
            }
        </div>
    );
};

export default Cousin;
import React, { use } from 'react';
import Cousin from './Cousin';
import { MoneyContext } from './FamilyTree';

const Aunt = ({asset}) => {

    const [money, setMoney] = use(MoneyContext);

    return (
        <div>
            <h2>Aunt</h2>

            <section className='flex'>
                <Cousin asset={asset} name={'Ahmoed'}></Cousin>
                <Cousin name={"Sayda"}></Cousin>
                <button onClick={() => setMoney(money + 2000)}>add 2000 tk</button>
            </section>

        </div>
    );
};

export default Aunt;
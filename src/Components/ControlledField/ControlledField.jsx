import React, { useState } from 'react';

const ControlledField = () => {

    const [password, setPassword] = useState('');

    const [error, setError]= useState('');

    const handleSubmit = (e) => {
       e.preventDefault();
       console.log('Submitted');
       if(password.length < 6){
        setError('6 characters or longer password needed');
       }
       else{
        setError('');
       }
    }

    const handlerPasswordOnChange = (e) => {
        console.log(e.target.value);
        setPassword(e.target.value);

        if(password.length < 6){
            setError('Password must be 6 characters or longer')
        }else{
            setError('')
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="email" name="email" id="" placeholder='Your Email' required />
                <br />
                <input type="password" name="password" id="" placeholder='Your Email Password' defaultValue={password} onChange={handlerPasswordOnChange}  required />
                <br />
                <input type="submit" value="Submit" />
            </form>

            <p style={{color: "red"}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlledField;
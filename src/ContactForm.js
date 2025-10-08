import React, { useState } from "react";

function ContactForm(){
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.include('@')) {
            setError('Please enter valid email.');
            return;
        }
        alert(`Thank you ${name}, your message has been sent! `);
        setName('');
        setEmail('');
        setMessage('');
        setError('');
    };
    return(
        <section style={{padding: '20px', maxWidth: '400px', margin: 'auto'}}>
            <h2>Contact Me</h2>
            <form onSubmit={handleSubmit}>
            <div>
                <label>Name:</label><br />
                <input type="text" value={name} onChange={ (e) =>
                    setName(e.target.value)} required />
            </div>
             <div>
                <label>Email:</label><br /><br />
                <input type="email" value={email} onChange={ (e) =>
                    setName(e.target.value)} required />
            </div>
             <div>
                <label>Message:</label><br />
                <textarea value={message} onChange={ (e) =>
                    setName(e.target.value)} required />
            </div>
            {error && <p style={{color: 'red'}}>{error}</p>}
            <button type="Submit">Send</button>
            </form>
            <p style={{fontSize: '12px', marginTop: '10px'}}>
                    Your data will only be used to contact you. We do not store on share you info
            </p>
        </section>
    );
}
export default ContactForm;
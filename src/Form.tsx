import React, { useState } from 'react';

const Form: React.FC = () => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setInput('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Enter the captain name"
            />
            <button type="submit">Submit</button>
        </form>
    );
};

export default Form;
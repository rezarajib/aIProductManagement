import React, { useState } from 'react';

const AIPrototype = () => {
    const [input, setInput] = useState("");
    const [response, setResponse] = useState("");

    const handleSimulation = () => {
        setResponse("Analyzing Prompt Quality...");
        setTimeout(() => {
            setResponse(`[Test Result] Prompt: "${input}" \nStatus: 200 OK \nOutput: Relevant and Safe.`);
        }, 1200);
    };

    return (
        <div className="p-10 max-w-4xl mx-auto min-h-screen">
            <h2 className="text-4xl font-bold mb-4 text-primary">Model/Prompt Testing Interface</h2>
            <p className="mb-8 text-gray-500 italic font-medium underline">Simulating AI Product Refinement & QA Checks</p>
            <div className="card bg-base-100 shadow-2xl p-8 border-t-8 border-primary">
                <label className="label text-xl font-bold">Enter Test Prompt:</label>
                <textarea 
                    className="textarea textarea-bordered h-40 text-lg focus:border-primary" 
                    placeholder="Example: Summarize the current business data trends..."
                    onChange={(e) => setInput(e.target.value)}
                ></textarea>
                <button onClick={handleSimulation} className="btn btn-primary btn-block mt-6">Test Prompt Quality</button>
                {response && (
                    <div className="mt-10 p-6 bg-secondary text-secondary-content rounded-lg font-mono whitespace-pre-line shadow-inner">
                        {response}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIPrototype;
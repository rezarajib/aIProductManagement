const QADashboard = () => {
    const testCases = [
        { id: "TC-01", name: "User Auth with LLM", type: "Security", status: "Passed", priority: "High" },
        { id: "TC-02", name: "FastAPI Connection Latency", type: "Backend", status: "Failed", priority: "Critical" },
        { id: "TC-03", name: "Prompt Injection Attack", type: "AI Safety", status: "Passed", priority: "High" },
        { id: "TC-04", name: "Landing Page Responsiveness", type: "Frontend", status: "Passed", priority: "Low" },
    ];

    return (
        <div className="p-10 max-w-6xl mx-auto min-h-screen">
            <h2 className="text-4xl font-bold mb-10 text-primary">QA Check & Issue Documentation</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="stat bg-white shadow rounded-box">
                    <div className="stat-title">Total Tests</div>
                    <div className="stat-value text-primary">14</div>
                </div>
                <div className="stat bg-white shadow rounded-box">
                    <div className="stat-title">Bugs Found</div>
                    <div className="stat-value text-error">02</div>
                </div>
                <div className="stat bg-white shadow rounded-box">
                    <div className="stat-title">Success Rate</div>
                    <div className="stat-value text-success">92%</div>
                </div>
            </div>
            <div className="overflow-x-auto shadow-2xl rounded-2xl">
                <table className="table w-full bg-base-100">
                    <thead className="bg-primary text-white text-lg">
                        <tr>
                            <th>Case ID</th>
                            <th>Feature Name</th>
                            <th>Priority</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody className="text-[16px]">
                        {testCases.map((tc) => (
                            <tr key={tc.id} className="hover">
                                <td className="font-bold">{tc.id}</td>
                                <td>{tc.name}</td>
                                <td><span className={`badge ${tc.priority === 'Critical' ? 'badge-error' : 'badge-warning'} font-semibold p-3`}>{tc.priority}</span></td>
                                <td><span className={`badge ${tc.status === 'Passed' ? 'badge-success' : 'badge-ghost'} font-bold p-3`}>{tc.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default QADashboard;
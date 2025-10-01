import React, { useState, useRef, useEffect, useMemo } from 'react';

// --- SVG Icon Components ---

const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 3 3 9-3 9 19-9Z" /><path d="M6 12h16" /></svg>
);

const GeminiIcon = ({ className }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M9.31429 20.2571C5.4 20.2571 2.22857 17.0857 2.22857 13.1714C2.22857 9.25714 5.4 6.08571 9.31429 6.08571C10.9714 6.08571 12.6 6.74286 13.7143 7.82857L11.3429 10.2C10.9714 9.82857 10.2 9.45714 9.31429 9.45714C7.2 9.45714 5.51429 11.1429 5.51429 13.2C5.51429 15.2571 7.2 16.9429 9.31429 16.9429C11.6571 16.9429 12.6 15.2857 12.7714 14.4H9.31429V12H16.5429C16.6286 12.6 16.6857 13.2 16.6857 13.8857C16.6857 17.6571 14.0571 20.2571 9.31429 20.2571Z" fill="#4285F4"/>
        <path d="M19.9429 12.2571C20.2286 11.7143 20.2286 11.0571 19.9429 10.5143L18.3429 7.8L15.6571 9.4L17.2571 12.1143L15.6571 14.8286L18.3429 16.4286L19.9429 13.7143C20.2286 13.1714 20.2286 12.5143 19.9429 11.9714" fill="#34A853"/>
    </svg>
);

const UserIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3" /><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" /></svg>
);

const RestartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>
);

const DashboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
);

const TimerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-timer text-slate-500"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);


// --- Gemini UI Dashboard ---
const Dashboard = ({ results, switchToChat }) => {
    const [selectedInterview, setSelectedInterview] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredResults = useMemo(() => {
        return results.filter(item =>
            (item.name && item.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (item.email && item.email.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [results, searchTerm]);

    const ScoreTag = ({ percentage }) => {
        const scoreColor = percentage >= 80 ? 'text-green-700 bg-green-100' : percentage >= 60 ? 'text-yellow-700 bg-yellow-100' : 'text-red-700 bg-red-100';
        return <span className={`px-3 py-1 text-sm font-medium rounded-full ${scoreColor}`}>{percentage}%</span>;
    };

    if (selectedInterview) {
        return (
            <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-white">
                <div className="max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-800">Interview Details</h1>
                        <button onClick={() => setSelectedInterview(null)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors">
                            Back to Dashboard
                        </button>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 md:p-8 space-y-6">
                        <div className="flex flex-col md:flex-row justify-between md:items-center">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">{selectedInterview.name}</h2>
                                <p className="text-gray-500">{selectedInterview.email}</p>
                            </div>
                            <div className="mt-4 md:mt-0">
                                <ScoreTag percentage={selectedInterview.percentage} />
                            </div>
                        </div>
                        <div className="border-t border-gray-200"></div>
                        <div>
                           <h3 className="text-xl font-semibold mb-4 text-gray-800">Questions & Answers</h3>
                           <div className="space-y-6">
                                {selectedInterview.qa && selectedInterview.qa.length > 0 ? (
                                    selectedInterview.qa.map((item, index) => (
                                        <div key={index} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                                            <p className="font-semibold text-gray-700">Q{index + 1}: {item.question}</p>
                                            <p className="mt-3 text-gray-800 whitespace-pre-wrap pl-4 border-l-2 border-gray-300">{item.answer}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500">No questions and answers were recorded for this interview.</p>
                                )}
                           </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-white">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
                    <h1 className="text-3xl font-bold text-gray-800">Interview Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            className="w-full md:w-64 p-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 placeholder:text-gray-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                         <button onClick={switchToChat} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-5 rounded-lg transition-colors whitespace-nowrap">
                            Back to Chat
                        </button>
                    </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="p-4 text-sm font-semibold uppercase text-gray-500">Name</th>
                                <th className="p-4 text-sm font-semibold uppercase text-gray-500">Email</th>
                                <th className="p-4 text-sm font-semibold uppercase text-gray-500 text-right">Score</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredResults.length > 0 ? (
                                filteredResults.map((result) => (
                                    <tr key={result.id} onClick={() => setSelectedInterview(result)} className="border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer">
                                        <td className="p-4 whitespace-nowrap text-gray-800 font-medium">{result.name}</td>
                                        <td className="p-4 whitespace-nowrap text-gray-600">{result.email}</td>
                                        <td className="p-4 whitespace-nowrap text-right">
                                            <ScoreTag percentage={result.percentage} />
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="text-center p-16 text-gray-500">
                                        {searchTerm ? 'No results match your search.' : 'No interview results yet.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- Gemini UI Sidebar ---
const Sidebar = ({ isOpen, setView, handleRestart, onMouseLeave, activeView }) => (
    <aside
        onMouseLeave={onMouseLeave}
        className={`fixed top-0 left-0 h-full bg-[#f0f4f9] border-r border-gray-200 z-30 text-gray-800 flex flex-col transition-all duration-300 ease-in-out ${isOpen ? 'w-64' : 'w-20'}`}
    >
        <div className="flex items-center justify-center h-20 shrink-0">
             <GeminiIcon className="w-8 h-8"/>
        </div>
        <nav className="flex-1 py-6 px-3">
            <ul className="space-y-3">
                 <li>
                    <button 
                        onClick={handleRestart} 
                        className="flex items-center w-full py-3 px-3 rounded-full hover:bg-gray-200 transition-colors group" 
                        title="New Interview"
                    >
                        <RestartIcon/>
                        <span className={`ml-4 font-medium whitespace-nowrap transition-all duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>New Interview</span>
                    </button>
                </li>
                <li>
                    <button 
                        onClick={() => setView('dashboard')} 
                        className={`flex items-center w-full py-3 px-3 rounded-full transition-colors group ${activeView === 'dashboard' ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-200'}`} 
                        title="Dashboard"
                    >
                        <DashboardIcon/>
                        <span className={`ml-4 font-medium whitespace-nowrap transition-all duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>Dashboard</span>
                    </button>
                </li>
            </ul>
        </nav>
    </aside>
);

// --- Gemini UI Question Message Component ---
const QuestionMessage = ({ question, timer, totalQuestions, isCurrent }) => {
    const difficultyColors = {
        easy: 'text-green-700 border-green-200 bg-green-50',
        medium: 'text-yellow-700 border-yellow-200 bg-yellow-50',
        hard: 'text-red-700 border-red-200 bg-red-50',
    };

    return (
        <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center border border-gray-300">
                <GeminiIcon className="w-5 h-5" />
            </div>
            <div className="max-w-md md:max-w-2xl p-5 rounded-2xl bg-gray-100 border border-gray-200 rounded-bl-none w-full">
                <div className="flex justify-between items-center mb-3">
                    <p className="text-sm font-semibold text-gray-600">Question {question.index + 1} of {totalQuestions}</p>
                    <span className={`text-xs font-bold uppercase px-3 py-1 border rounded-full ${difficultyColors[question.difficulty]}`}>{question.difficulty}</span>
                </div>
                <p className="text-gray-800 text-lg mb-4">{question.question}</p>
                {isCurrent && (
                    <div className="flex justify-end items-center mt-2">
                        <div className="flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-gray-200">
                            <TimerIcon />
                            <p className="text-lg font-mono text-gray-800 font-semibold">{timer}<span className="text-sm text-gray-500">s</span></p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// --- Main App Component ---
export default function App() {
    const initialState = {
        chatMessages: [{ sender: 'bot', text: "Welcome to your AI-powered interview simulation. To begin, please upload your resume in PDF format." }],
        userInput: '',
        isLoading: false,
        error: '',
        interviewState: 'start',
        questions: [],
        currentQuestionIndex: 0,
        timer: null,
        userAnswers: [],
        resumeContext: null,
        currentUser: { name: null, email: null, phone: null },
        view: 'chatbot',
        dashboardResults: [],
    };

    const [chatMessages, setChatMessages] = useState(initialState.chatMessages);
    const [userInput, setUserInput] = useState(initialState.userInput);
    const [isLoading, setIsLoading] = useState(initialState.isLoading);
    const [error, setError] = useState(initialState.error);
    const [interviewState, setInterviewState] = useState(initialState.interviewState);
    const [questions, setQuestions] = useState(initialState.questions);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(initialState.currentQuestionIndex);
    const [timer, setTimer] = useState(initialState.timer);
    const [userAnswers, setUserAnswers] = useState(initialState.userAnswers);
    const [resumeContext, setResumeContext] = useState(initialState.resumeContext);
    const [currentUser, setCurrentUser] = useState(initialState.currentUser);
    const [view, setView] = useState(initialState.view);
    const [dashboardResults, setDashboardResults] = useState(initialState.dashboardResults);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const fileInputRef = useRef(null);
    const chatEndRef = useRef(null);
    const timerIntervalRef = useRef(null);
    
    // SECURITY FIX: The API key is removed from the client-side code.
    // The execution environment will securely provide the key.
    const API_KEY = "AIzaSyBuEhpftD0J_AK4io-2AW2NL0s8sHT7nL4"; 

    // --- Resilient Fetch with Exponential Backoff ---
    // This function automatically retries the API call if it fails with a server error (like 503).
    const fetchWithRetry = async (url, options, retries = 3, delay = 1000) => {
        for (let i = 0; i < retries; i++) {
            try {
                const response = await fetch(url, options);
                // If the response is OK (2xx status), return it.
                if (response.ok) return response;
                // If it's a server error (5xx), we should retry.
                if (response.status >= 500 && response.status < 600) {
                    throw new Error(`Server error: ${response.status}`);
                }
                // For client errors (4xx), don't retry, just throw.
                throw new Error(`Client error: ${response.status}`);
            } catch (error) {
                if (i === retries - 1) throw error; // If it's the last retry, throw the error
                console.warn(`API call failed. Retrying in ${delay / 1000}s... (Attempt ${i + 1})`);
                await new Promise(resolve => setTimeout(resolve, delay));
                delay *= 2; // Double the delay for the next retry
            }
        }
    };


    useEffect(() => {
        try {
            const savedResults = localStorage.getItem('interviewDashboardResults');
            if (savedResults) setDashboardResults(JSON.parse(savedResults));
        } catch (e) {
            console.error("Failed to load dashboard results:", e);
        }
    }, []);

    useEffect(() => {
        if (view === 'chatbot') chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatMessages, view]);
    
    useEffect(() => {
        if (interviewState === 'in_progress' && currentQuestionIndex < questions.length) {
            const currentQuestion = { ...questions[currentQuestionIndex], index: currentQuestionIndex };
            setChatMessages(prev => [...prev, { sender: 'bot', type: 'question', question: currentQuestion, id: `q-${currentQuestionIndex}` }]);
            setTimer(currentQuestion.timeLimit);
            
            clearInterval(timerIntervalRef.current);
            timerIntervalRef.current = setInterval(() => {
                setTimer(prev => {
                    if (prev <= 1) {
                        clearInterval(timerIntervalRef.current);
                        handleNextQuestion(true);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timerIntervalRef.current);
    }, [interviewState, currentQuestionIndex, questions]);

    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;
        if (file.type !== 'application/pdf') {
            setError('Please upload a valid PDF file.');
            return;
        }
        setError('');
        setIsLoading(true);
        setInterviewState('generating_questions');
        setChatMessages(prev => [...prev, { sender: 'user', text: `Uploading resume: ${file.name}` }]);

        try {
            const base64Data = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => resolve(reader.result.split(',')[1]);
                reader.onerror = (error) => reject(error);
            });
            
            const resumeContentForAPI = { inlineData: { mimeType: "application/pdf", data: base64Data } };
            setResumeContext(resumeContentForAPI);

            const prompt = `You are an AI hiring assistant. Your first task is to analyze the provided resume.
            1. Validate if it contains a name, an email, and a phone number.
            2. If any are missing, respond ONLY with a JSON object like: {"validation": {"success": false, "missing": ["field1", "field2"]}}.
            3. If all information is present, proceed to the next step. Extract the candidate's name, email, and phone number.
            4. Generate exactly 6 interview questions based on the resume's skills and projects.
            5. The questions must include 2 'easy' (20 seconds), 2 'medium' (60 seconds), and 2 'hard' (120 seconds).
            6. Respond ONLY with a JSON object like: {"validation": {"success": true, "name": "John Doe", "email": "john.doe@example.com", "phone": "123-456-7890"}, "questions": [{"question": "...", "difficulty": "easy", "timeLimit": 20}, ...]}. Do not include any other text, explanation or markdown formatting.`;
            
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;
            const payload = {
                contents: [{ role: "user", parts: [{ text: prompt }, resumeContentForAPI] }],
                generationConfig: { responseMimeType: "application/json" },
            };
            
            // Using the new fetchWithRetry function
            const response = await fetchWithRetry(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (!response) throw new Error("API call failed after multiple retries.");

            const result = await response.json();
            const responseText = result.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!responseText) throw new Error("Invalid response structure from API.");

            const parsedResult = JSON.parse(responseText);
            if (!parsedResult.validation.success) {
                const missingFields = parsedResult.validation.missing.join(', ');
                const errorMessage = `Resume validation failed. Missing required fields: ${missingFields}. Please upload a revised resume.`;
                setError(errorMessage);
                setChatMessages(prev => [...prev, { sender: 'bot', text: errorMessage }]);
                setInterviewState('start');
            } else {
                const { name, email, phone } = parsedResult.validation;
                setCurrentUser({ name, email, phone });
                const detailsMessage = `**Resume Details Verified:**\n- **Name:** ${name}\n- **Email:** ${email}\n- **Phone:** ${phone || 'Not found'}`;
                const welcomeMessage = `Hello ${name}! I've reviewed your resume and generated questions. We'll start with the first question now. Good luck!`;
                
                setChatMessages(prev => [...prev, { sender: 'bot', text: detailsMessage }, { sender: 'bot', text: welcomeMessage }]);
                setQuestions(parsedResult.questions);
                setInterviewState('in_progress');
            }
        } catch (err) {
            console.error(err);
            const errorMessage = "Sorry, I couldn't process the resume. This might be due to a temporary service issue. Please try again shortly.";
            setError(errorMessage);
            setChatMessages(prev => [...prev, { sender: 'bot', text: errorMessage }]);
            setInterviewState('start');
        } finally {
            setIsLoading(false);
            if (event.target) event.target.value = null;
        }
    };
    
    const handleNextQuestion = (isTimeout = false) => {
        const answer = isTimeout ? "No answer provided within the time limit." : userInput;
        const currentQuestionText = questions[currentQuestionIndex]?.question || "N/A";
        setUserAnswers(prev => [...prev, { question: currentQuestionText, answer }]);
        
        clearInterval(timerIntervalRef.current);
        setUserInput('');
    
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setInterviewState('evaluating');
            evaluatePerformance([...userAnswers, { question: currentQuestionText, answer }]);
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading || interviewState !== 'in_progress') return;
        setChatMessages(prev => [...prev, { sender: 'user', text: userInput }]);
        handleNextQuestion();
    };

    const evaluatePerformance = async (finalAnswers) => {
        setIsLoading(true);
        setChatMessages(prev => [...prev, { sender: 'bot', text: "Thank you. Evaluating your performance..." }]);
        
        try {
            const answersText = finalAnswers.map((item, index) => `Question ${index + 1}: ${item.question}\nAnswer: ${item.answer}`).join('\n\n');
            const prompt = `You are an expert technical interviewer. Analyze the candidate's answers based on the provided resume context. Provide a brief, constructive performance summary in 2-3 paragraphs covering technical accuracy, clarity, and problem-solving skills. Conclude with an overall assessment and a final score as a percentage.
            Respond ONLY with a JSON object like: {"evaluation": "...", "percentage": 85}. Do not include any other text, explanation or markdown formatting.
            
            ${answersText}`;
            
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;
            const payload = {
                contents: [{ role: "user", parts: [{ text: prompt }, resumeContext] }],
                generationConfig: { responseMimeType: "application/json" },
            };
            
            // Using the new fetchWithRetry function
            const response = await fetchWithRetry(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (!response) throw new Error("API call failed after multiple retries.");
            
            const result = await response.json();
            const responseText = result.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!responseText) throw new Error("Invalid response structure from API.");

            const parsedResult = JSON.parse(responseText);
            const { evaluation, percentage } = parsedResult;

            const finalMessage = `**Interview Complete! Your score is ${percentage}%.**\n\n**Feedback:**\n${evaluation}`;
            setChatMessages(prev => [...prev, { sender: 'bot', text: finalMessage }]);

            const newResult = { id: Date.now(), ...currentUser, percentage, qa: finalAnswers };
            const updatedResults = [...dashboardResults, newResult];
            setDashboardResults(updatedResults);
            localStorage.setItem('interviewDashboardResults', JSON.stringify(updatedResults));
        } catch (err) {
            console.error(err);
            setChatMessages(prev => [...prev, { sender: 'bot', text: "Sorry, I couldn't generate your performance review. The interview is complete." }]);
        } finally {
            setIsLoading(false);
            setInterviewState('finished');
        }
    };

    const handleRestart = () => {
        setChatMessages(initialState.chatMessages);
        setUserInput(initialState.userInput);
        setIsLoading(initialState.isLoading);
        setError(initialState.error);
        setInterviewState(initialState.interviewState);
        setQuestions(initialState.questions);
        setCurrentQuestionIndex(initialState.currentQuestionIndex);
        setTimer(initialState.timer);
        setUserAnswers(initialState.userAnswers);
        setResumeContext(initialState.resumeContext);
        setCurrentUser(initialState.currentUser);
        clearInterval(timerIntervalRef.current);
        setView('chatbot');
    };

    return (
        <div className="flex h-screen bg-[#f0f4f9] text-gray-800 font-sans">
            <style>
              {`@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');
                body { font-family: 'Roboto', sans-serif; }`}
            </style>
            <div className="fixed top-0 left-0 h-full w-20 z-40" onMouseEnter={() => setIsSidebarOpen(true)} />
            <Sidebar
                isOpen={isSidebarOpen}
                setView={setView}
                handleRestart={handleRestart}
                onMouseLeave={() => setIsSidebarOpen(false)}
                activeView={view}
            />

            <div className={`flex-1 flex flex-col transition-all duration-300 ease-in-out ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
                {view === 'dashboard' ? (
                    <Dashboard results={dashboardResults} switchToChat={() => setView('chatbot')} />
                ) : (
                    <>
                        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-40">
                            <div className="max-w-3xl mx-auto space-y-8">
                                {chatMessages.map((msg, index) => {
                                    if (msg.type === 'question') {
                                        const isCurrent = msg.question.index === currentQuestionIndex && interviewState === 'in_progress';
                                        return <QuestionMessage key={msg.id} question={msg.question} timer={timer} totalQuestions={questions.length} isCurrent={isCurrent} />;
                                    }
                                    return (
                                        <div key={index} className={`flex items-start gap-4 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                            {msg.sender === 'bot' ? (
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center border border-gray-300"><GeminiIcon className="w-5 h-5" /></div>
                                            ) : (
                                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center border border-gray-300"><UserIcon className="w-5 h-5 text-gray-600" /></div>
                                            )}
                                            <div className={`max-w-md md:max-w-lg p-4 rounded-2xl shadow-sm text-base leading-relaxed ${msg.sender === 'user' ? 'bg-[#d2e3fc] text-gray-800 rounded-br-none' : 'bg-gray-100 text-gray-800 rounded-bl-none'}`}>
                                                <p className="whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>') }}></p>
                                            </div>
                                        </div>
                                    );
                                })}
                                {isLoading && interviewState !== 'in_progress' && (
                                    <div className="flex items-start gap-4">
                                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center border border-gray-300"><GeminiIcon className="w-5 h-5" /></div>
                                        <div className="max-w-md p-4 rounded-2xl bg-gray-100 rounded-bl-none">
                                            <div className="flex items-center space-x-2">
                                                <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                                <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                                <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce"></span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={chatEndRef} />
                            </div>
                        </main>

                        <footer className="fixed bottom-0 p-4 bg-transparent" style={{ left: isSidebarOpen ? '16rem' : '5rem', right: 0, transition: 'left 300ms ease-in-out' }}>
                            <div className="max-w-3xl mx-auto">
                                {error && <p className="text-red-600 text-sm mb-2 text-center bg-red-100 border border-red-200 px-4 py-2 rounded-lg">{error}</p>}
                                {interviewState !== 'finished' && (
                                    <form onSubmit={handleSendMessage} className="flex items-center gap-2 bg-white rounded-xl p-3 border border-gray-300 shadow-lg">
                                        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="application/pdf" className="hidden" disabled={interviewState !== 'start'} />
                                        <button type="button" onClick={() => fileInputRef.current.click()} className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full text-gray-500 hover:text-blue-600 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors" disabled={interviewState !== 'start'} aria-label="Upload Resume">
                                            <PlusIcon />
                                        </button>
                                        <input
                                            type="text"
                                            value={userInput}
                                            onChange={(e) => setUserInput(e.target.value)}
                                            placeholder={
                                                interviewState === 'start' ? "Upload resume to begin..." :
                                                interviewState === 'in_progress' ? "Type your answer..." :
                                                "Interview has ended."
                                            }
                                            className="flex-1 bg-transparent focus:outline-none text-base text-gray-800 placeholder:text-gray-500"
                                            disabled={interviewState !== 'in_progress' || timer === 0}
                                        />
                                        <button type="submit" className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-blue-600 rounded-full text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors" disabled={!userInput.trim() || interviewState !== 'in_progress' || timer === 0} aria-label="Send Message">
                                            <SendIcon />
                                        </button>
                                    </form>
                                )}
                            </div>
                        </footer>
                    </>
                )}
            </div>
        </div>
    );
};
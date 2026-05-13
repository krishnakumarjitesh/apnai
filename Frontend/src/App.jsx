import './App.css';
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import Login from "./Login.jsx"; // ✅ added
import { MyContext } from "./MyContext.jsx";
import { useState } from 'react';
import { v1 as uuidv1 } from "uuid";

function App() {
    const [user, setUser] = useState(() => {
        // ✅ check if already logged in
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    const [prompt, setPrompt] = useState("");
    const [reply, setReply] = useState(null);
    const [currThreadId, setCurrThreadId] = useState(uuidv1());
    const [prevChats, setPrevChats] = useState([]);
    const [newChat, setNewChat] = useState(true);
    const [allThreads, setAllThreads] = useState([]);

    const handleLogin = (userData) => {
        setUser(userData); // ✅ login
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null); // ✅ logout
        setAllThreads([]);
        setPrevChats([]);
        setNewChat(true);
    };

    const providerValues = {
        prompt, setPrompt,
        reply, setReply,
        currThreadId, setCurrThreadId,
        newChat, setNewChat,
        prevChats, setPrevChats,
        allThreads, setAllThreads,
        user, handleLogout // ✅ pass to context
    };

    // ✅ Show login page if not logged in
    if (!user) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className='app'>
            <MyContext.Provider value={providerValues}>
                <Sidebar />
                <ChatWindow />
            </MyContext.Provider>
        </div>
    );
}

export default App;
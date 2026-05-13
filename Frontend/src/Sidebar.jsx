import "./Sidebar.css";
import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext.jsx";
import { v1 as uuidv1 } from "uuid";

function Sidebar() {
    const {
        allThreads, setAllThreads,
        currThreadId, setCurrThreadId,
        setNewChat, setPrompt,
        setReply, setPrevChats
    } = useContext(MyContext);

    // ✅ Fetch all threads from backend
    const getAllThreads = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/thread");
            const res = await response.json();
            const filteredData = res.map(thread => ({
                threadId: thread.threadId,
                title: thread.title
            }));
            setAllThreads(filteredData);
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ Reload threads when thread changes
    useEffect(() => {
        getAllThreads();
    }, [currThreadId]);

    // ✅ Create new chat
    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
    };

    // ✅ Switch to existing thread
    const changeThread = async (newThreadId) => {
        setCurrThreadId(newThreadId);
        try {
            const response = await fetch(`http://localhost:8080/api/thread/${newThreadId}`);
            const res = await response.json();
            setPrevChats(res);
            setNewChat(false);
            setReply(null);
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ Delete a thread
    const deleteThread = async (threadId) => {
        try {
            await fetch(`http://localhost:8080/api/thread/${threadId}`, { method: "DELETE" });
            setAllThreads(prev => prev.filter(thread => thread.threadId !== threadId));
            if (threadId === currThreadId) {
                createNewChat();
            }
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <section className="sidebar">
            {/* ✅ New chat button */}
            <button onClick={createNewChat}>
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>

            {/* ✅ Dynamic thread history */}
            <ul className="history">
                {allThreads?.length === 0 && (
                    <li className="noHistory">No chats yet</li>
                )}
                {allThreads?.map((thread, idx) => (
                    <li
                        key={idx}
                        onClick={() => changeThread(thread.threadId)}
                        className={thread.threadId === currThreadId ? "highlighted" : ""}
                    >
                        {thread.title}
                        {/* ✅ Delete button */}
                        <i
                            className="fa-solid fa-trash"
                            onClick={(e) => {
                                e.stopPropagation();
                                deleteThread(thread.threadId);
                            }}
                        ></i>
                    </li>
                ))}

            <li className="demoHistory">What is React?</li>
            <li className="demoHistory">Explain JavaScript</li>
            <li className="demoHistory">What is an API?</li>
            <li className="demoHistory">Python vs JavaScript</li>
            </ul>

            <div className="sign">
                <p>By Apnai &hearts;</p>  
            </div>
        </section>
    );
}

export default Sidebar;
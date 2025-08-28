import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  CheckCircle,
  Circle,
  Trash2,
  Plus,
  Sparkles,
} from "lucide-react";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  aiGenerated: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [chatHistory, setChatHistory] = useState<
    { role: "user" | "assistant"; content: string }[]
  >([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory]);

  // Simulate AI processing and task generation
  const generateTasksFromPrompt = async (prompt: string): Promise<Task[]> => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simple AI-like task generation based on keywords
    const lowerPrompt = prompt.toLowerCase();
    const generatedTasks: Task[] = [];

    if (
      lowerPrompt.includes("work") ||
      lowerPrompt.includes("office") ||
      lowerPrompt.includes("job")
    ) {
      generatedTasks.push(
        {
          id: Date.now().toString() + "-1",
          text: "Review and respond to emails",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-2",
          text: "Prepare for team meeting",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-3",
          text: "Update project documentation",
          completed: false,
          aiGenerated: true,
        }
      );
    }

    if (
      lowerPrompt.includes("home") ||
      lowerPrompt.includes("house") ||
      lowerPrompt.includes("clean")
    ) {
      generatedTasks.push(
        {
          id: Date.now().toString() + "-4",
          text: "Do laundry",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-5",
          text: "Clean kitchen",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-6",
          text: "Organize living room",
          completed: false,
          aiGenerated: true,
        }
      );
    }

    if (
      lowerPrompt.includes("study") ||
      lowerPrompt.includes("learn") ||
      lowerPrompt.includes("course")
    ) {
      generatedTasks.push(
        {
          id: Date.now().toString() + "-7",
          text: "Read assigned chapters",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-8",
          text: "Complete practice exercises",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-9",
          text: "Review notes from previous session",
          completed: false,
          aiGenerated: true,
        }
      );
    }

    if (
      lowerPrompt.includes("health") ||
      lowerPrompt.includes("exercise") ||
      lowerPrompt.includes("gym")
    ) {
      generatedTasks.push(
        {
          id: Date.now().toString() + "-10",
          text: "Go for a 30-minute walk",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-11",
          text: "Do strength training exercises",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-12",
          text: "Drink 8 glasses of water",
          completed: false,
          aiGenerated: true,
        }
      );
    }

    // Default tasks if no specific keywords found
    if (generatedTasks.length === 0) {
      generatedTasks.push(
        {
          id: Date.now().toString() + "-13",
          text: "Plan your day",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-14",
          text: "Set priorities for the week",
          completed: false,
          aiGenerated: true,
        },
        {
          id: Date.now().toString() + "-15",
          text: "Review and organize tasks",
          completed: false,
          aiGenerated: true,
        }
      );
    }

    return generatedTasks;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    setIsProcessing(true);

    // Add user message to chat
    setChatHistory((prev) => [...prev, { role: "user", content: userMessage }]);

    try {
      const generatedTasks = await generateTasksFromPrompt(userMessage);

      // Add AI response to chat
      const aiResponse = `I've created ${generatedTasks.length} tasks based on your request: "${userMessage}". Here's what I've added to your todo list:`;
      setChatHistory((prev) => [
        ...prev,
        { role: "assistant", content: aiResponse },
      ]);

      // Add generated tasks to the list
      setTasks((prev) => [...prev, ...generatedTasks]);
    } catch (error) {
      console.error("Error generating tasks:", error);
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I encountered an error while generating tasks. Please try again.",
        },
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const addManualTask = () => {
    const newTask: Task = {
      id: Date.now().toString(),
      text: "New task",
      completed: false,
      aiGenerated: false,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  return (
    <div className="app">
      <div className="header">
        <div className="header-content">
          <div className="logo">
            <Sparkles className="logo-icon" />
            <h1>AI Todo Assistant</h1>
          </div>
          <p className="subtitle">
            Describe what you want to accomplish, and I'll create your todo list
          </p>
        </div>
      </div>

      <div className="main-container">
        <div className="chat-container">
          <div className="chat-messages">
            {chatHistory.length === 0 && (
              <div className="welcome-message">
                <Sparkles className="welcome-icon" />
                <h2>Welcome to AI Todo Assistant!</h2>
                <p>Try asking me to create tasks for you. For example:</p>
                <ul>
                  <li>"Create a todo list for my work day"</li>
                  <li>"I need to clean my house this weekend"</li>
                  <li>"Help me plan my study session"</li>
                  <li>"I want to focus on my health and fitness"</li>
                </ul>
              </div>
            )}

            {chatHistory.map((message, index) => (
              <div key={index} className={`message ${message.role}`}>
                <div className="message-content">{message.content}</div>
              </div>
            ))}

            {isProcessing && (
              <div className="message assistant">
                <div className="message-content">
                  <div className="typing-indicator">
                    <div className="dot"></div>
                    <div className="dot"></div>
                    <div className="dot"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="input-form">
            <div className="input-container">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Describe what you want to accomplish..."
                disabled={isProcessing}
                className="chat-input"
              />
              <button
                type="submit"
                disabled={isProcessing || !inputValue.trim()}
                className="send-button"
              >
                <Send size={20} />
              </button>
            </div>
          </form>
        </div>

        <div className="tasks-container">
          <div className="tasks-header">
            <h2>Your Tasks</h2>
            <button onClick={addManualTask} className="add-task-btn">
              <Plus size={16} />
              Add Task
            </button>
          </div>

          <div className="tasks-list">
            {tasks.length === 0 ? (
              <div className="empty-state">
                <p>
                  No tasks yet. Start by describing what you want to accomplish!
                </p>
              </div>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className={`task-item ${task.completed ? "completed" : ""}`}
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className="task-toggle"
                  >
                    {task.completed ? (
                      <CheckCircle size={20} />
                    ) : (
                      <Circle size={20} />
                    )}
                  </button>
                  <span className="task-text">{task.text}</span>
                  {task.aiGenerated && (
                    <Sparkles size={14} className="ai-indicator" />
                  )}
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="delete-task"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {tasks.length > 0 && (
            <div className="tasks-summary">
              <p>
                {tasks.filter((t) => t.completed).length} of {tasks.length}{" "}
                tasks completed
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

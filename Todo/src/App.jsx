import { useState, useEffect } from "react";

const CATEGORIES = ["All", "Work", "Personal", "Shopping", "Health"];
const PRIORITIES = ["low", "medium", "high"];
const PRIORITY_COLORS = { low: "#34D399", medium: "#FBBF24", high: "#F87171" };
const PRIORITY_LABELS = { low: "Low", medium: "Med", high: "High" };

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export default function TodoApp() {
  const [todos, setTodos] = useState([
    {
      id: "1",
      text: "Build a portfolio website",
      category: "Work",
      priority: "high",
      done: false,
      createdAt: Date.now() - 86400000,
    },
    {
      id: "2",
      text: "Learn React hooks deeply",
      category: "Work",
      priority: "medium",
      done: false,
      createdAt: Date.now() - 3600000,
    },
    {
      id: "3",
      text: "Go for a morning run",
      category: "Health",
      priority: "low",
      done: true,
      createdAt: Date.now() - 7200000,
    },
  ]);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([
      {
        id: generateId(),
        text: input.trim(),
        category,
        priority,
        done: false,
        createdAt: Date.now(),
      },
      ...todos,
    ]);
    setInput("");
  };

  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));
  const clearCompleted = () => setTodos(todos.filter((t) => !t.done));

  const saveEdit = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: editText } : t)));
    setEditId(null);
  };

  let filtered = todos
    .filter((t) => filter === "All" || t.category === filter)
    .filter(
      (t) =>
        statusFilter === "all" ||
        (statusFilter === "active" ? !t.done : t.done),
    )
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase()));

  if (sortBy === "newest")
    filtered = [...filtered].sort((a, b) => b.createdAt - a.createdAt);
  else if (sortBy === "priority")
    filtered = [...filtered].sort(
      (a, b) =>
        ["high", "medium", "low"].indexOf(a.priority) -
        ["high", "medium", "low"].indexOf(b.priority),
    );
  else if (sortBy === "az")
    filtered = [...filtered].sort((a, b) => a.text.localeCompare(b.text));

  const done = todos.filter((t) => t.done).length;
  const pct = todos.length ? Math.round((done / todos.length) * 100) : 0;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F0F14",
        color: "#E8E6E1",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        padding: "24px 16px",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        input, textarea, select { font-family: inherit; }
        ::placeholder { color: rgba(232,230,225,0.3); }
        @keyframes slideIn { from { opacity:0; transform: translateX(-12px); } to { opacity:1; transform: translateX(0); } }
        @keyframes fadeOut { to { opacity:0; transform: scale(0.95); } }
        .todo-item { animation: slideIn 0.25s ease; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
        .chip { transition: all 0.15s; cursor: pointer; }
        .chip:hover { transform: translateY(-1px); }
        input:focus, textarea:focus { outline: none; }
      `}</style>

      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 28 }}>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans'",
              fontWeight: 800,
              fontSize: 32,
              margin: 0,
              letterSpacing: -1,
            }}
          >
            My Tasks <span style={{ fontSize: 28 }}>✅</span>
          </h1>
          <p style={{ opacity: 0.4, fontSize: 14, margin: "6px 0 0" }}>
            Stay organised, stay ahead.
          </p>
        </div>

        {/* Progress */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: "16px 20px",
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 10,
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, opacity: 0.6 }}>
              Progress
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#34D399" }}>
              {done}/{todos.length} done · {pct}%
            </span>
          </div>
          <div
            style={{
              height: 6,
              background: "rgba(255,255,255,0.08)",
              borderRadius: 99,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${pct}%`,
                background: "linear-gradient(90deg,#34D399,#059669)",
                borderRadius: 99,
                transition: "width 0.5s ease",
              }}
            />
          </div>
        </div>

        {/* Add Task */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Add a new task… (Enter to save)"
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 10,
              padding: "12px 16px",
              color: "#E8E6E1",
              fontSize: 14,
              marginBottom: 12,
            }}
          />
          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                background: "#1a1a24",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 8,
                padding: "8px 12px",
                color: "#E8E6E1",
                fontSize: 13,
                flex: 1,
                minWidth: 120,
              }}
            >
              {CATEGORIES.slice(1).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <div style={{ display: "flex", gap: 6 }}>
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className="chip"
                  style={{
                    padding: "7px 12px",
                    borderRadius: 8,
                    border: `1px solid ${priority === p ? PRIORITY_COLORS[p] : "rgba(255,255,255,0.1)"}`,
                    background:
                      priority === p
                        ? `${PRIORITY_COLORS[p]}22`
                        : "transparent",
                    color:
                      priority === p
                        ? PRIORITY_COLORS[p]
                        : "rgba(255,255,255,0.5)",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {PRIORITY_LABELS[p]}
                </button>
              ))}
            </div>
            <button
              onClick={addTodo}
              style={{
                padding: "8px 20px",
                borderRadius: 8,
                background: "linear-gradient(135deg, #6366F1, #8B5CF6)",
                border: "none",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                cursor: "pointer",
              }}
            >
              + Add
            </button>
          </div>
        </div>

        {/* Filters */}
        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 12,
            flexWrap: "wrap",
          }}
        >
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className="chip"
              style={{
                padding: "6px 14px",
                borderRadius: 99,
                border: `1px solid ${filter === c ? "#6366F1" : "rgba(255,255,255,0.1)"}`,
                background: filter === c ? "#6366F122" : "transparent",
                color: filter === c ? "#818CF8" : "rgba(255,255,255,0.5)",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            gap: 8,
            marginBottom: 16,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search tasks…"
            style={{
              flex: 1,
              minWidth: 140,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8,
              padding: "8px 12px",
              color: "#E8E6E1",
              fontSize: 13,
            }}
          />
          {["all", "active", "done"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className="chip"
              style={{
                padding: "7px 12px",
                borderRadius: 8,
                border: `1px solid ${statusFilter === s ? "#FBBF24" : "rgba(255,255,255,0.1)"}`,
                background: statusFilter === s ? "#FBBF2422" : "transparent",
                color: statusFilter === s ? "#FBBF24" : "rgba(255,255,255,0.4)",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
                textTransform: "capitalize",
              }}
            >
              {s}
            </button>
          ))}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              background: "#1a1a24",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8,
              padding: "8px 10px",
              color: "#E8E6E1",
              fontSize: 12,
            }}
          >
            <option value="newest">Newest</option>
            <option value="priority">Priority</option>
            <option value="az">A–Z</option>
          </select>
        </div>

        {/* Todo List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.length === 0 && (
            <div
              style={{
                textAlign: "center",
                padding: "40px 20px",
                opacity: 0.3,
              }}
            >
              <div style={{ fontSize: 40 }}>🎯</div>
              <p style={{ fontSize: 14, marginTop: 8 }}>No tasks found</p>
            </div>
          )}
          {filtered.map((todo) => (
            <div
              key={todo.id}
              className="todo-item"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 16px",
                background: todo.done
                  ? "rgba(255,255,255,0.02)"
                  : "rgba(255,255,255,0.05)",
                border: `1px solid ${todo.done ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.1)"}`,
                borderRadius: 12,
                borderLeft: `3px solid ${PRIORITY_COLORS[todo.priority]}`,
                transition: "all 0.2s",
              }}
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  border: `2px solid ${todo.done ? "#34D399" : "rgba(255,255,255,0.2)"}`,
                  background: todo.done ? "#34D399" : "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  color: "#fff",
                  fontSize: 13,
                  transition: "all 0.2s",
                }}
              >
                {todo.done ? "✓" : ""}
              </button>
              {editId === todo.id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={() => saveEdit(todo.id)}
                  onKeyDown={(e) => e.key === "Enter" && saveEdit(todo.id)}
                  autoFocus
                  style={{
                    flex: 1,
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid #6366F1",
                    borderRadius: 6,
                    padding: "4px 8px",
                    color: "#E8E6E1",
                    fontSize: 14,
                  }}
                />
              ) : (
                <span
                  style={{
                    flex: 1,
                    fontSize: 14,
                    fontWeight: 500,
                    opacity: todo.done ? 0.35 : 0.9,
                    textDecoration: todo.done ? "line-through" : "none",
                  }}
                >
                  {todo.text}
                </span>
              )}
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 600,
                  padding: "3px 8px",
                  borderRadius: 99,
                  background: "rgba(255,255,255,0.07)",
                  opacity: 0.6,
                }}
              >
                {todo.category}
              </span>
              <button
                onClick={() => {
                  setEditId(todo.id);
                  setEditText(todo.text);
                }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  opacity: 0.4,
                  fontSize: 14,
                  padding: 4,
                }}
              >
                ✏️
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  opacity: 0.4,
                  fontSize: 14,
                  padding: 4,
                }}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        {todos.some((t) => t.done) && (
          <button
            onClick={clearCompleted}
            style={{
              marginTop: 16,
              width: "100%",
              padding: "10px",
              background: "rgba(248,113,113,0.08)",
              border: "1px solid rgba(248,113,113,0.2)",
              borderRadius: 10,
              color: "#F87171",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            🗑️ Clear {done} completed task{done > 1 ? "s" : ""}
          </button>
        )}
      </div>
    </div>
  );
}

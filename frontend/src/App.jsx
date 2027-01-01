
import { useState, useEffect } from "react";

import BugForm from "./components/BugForm";
import BugTable from "./components/BugTable";
import Message from "./components/Message";

import {
    getAllBugs,
    createBug,
    updateBug,
    deleteBug
} from "./services/bugService";

function App() {

    const [bugs, setBugs] = useState([]);
    const [editingBug, setEditingBug] = useState(null);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    // Display success or error message
    const showMessage = (text, type) => {
        setMessage(text);
        setMessageType(type);

        setTimeout(() => {
            setMessage("");
        }, 3000);
    };

    // Get all bugs from backend
    const fetchBugs = async () => {
        try {
            const response = await getAllBugs();
            setBugs(response.data);
        } catch (error) {
            console.error("Fetch bugs error:", error);
            console.error("Backend response:", error.response?.data);

            showMessage(
                error.response?.data?.message ||
                error.message ||
                "Failed to load bugs!",
                "error"
            );
        }
    };

    useEffect(() => {
        fetchBugs();
    }, []);

    // Add or update bug
    const handleSubmit = async (bug) => {
        try {
            if (editingBug) {
                await updateBug(editingBug.id, bug);
                showMessage("Bug updated successfully!", "success");
                setEditingBug(null);
            } else {
                await createBug(bug);
                showMessage("Bug added successfully!", "success");
            }

            await fetchBugs();

        } catch (error) {
            console.error("Bug operation error:", error);
            console.error("Backend response:", error.response?.data);

            showMessage(
                error.response?.data?.message ||
                error.message ||
                "Operation failed!",
                "error"
            );
        }
    };

    // Edit selected bug
    const handleEdit = (bug) => {
        setEditingBug(bug);
    };

    // Cancel editing
    const handleCancel = () => {
        setEditingBug(null);
    };

    // Delete bug
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this bug?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await deleteBug(id);
            showMessage("Bug deleted successfully!", "success");
            await fetchBugs();

        } catch (error) {
            console.error("Delete bug error:", error);
            console.error("Backend response:", error.response?.data);

            showMessage(
                error.response?.data?.message ||
                error.message ||
                "Failed to delete bug!",
                "error"
            );
        }
    };

    return (
        <div className="app">

            <header>
                <h1>Automated Bug Tracking System</h1>
                <p>Manage and track software bugs easily</p>
            </header>

            <main>

                <Message
                    message={message}
                    type={messageType}
                />

                <BugForm
                    onSubmit={handleSubmit}
                    editingBug={editingBug}
                    onCancel={handleCancel}
                />

                <BugTable
                    bugs={bugs}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </main>

        </div>
    );
}

export default App;

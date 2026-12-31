import { useState, useEffect } from "react";

function BugForm({ onSubmit, editingBug, onCancel }) {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("OPEN");
    const [priority, setPriority] = useState("LOW");
    const [assignedTo, setAssignedTo] = useState("");

    useEffect(() => {
        if (editingBug) {
            setTitle(editingBug.title || "");
            setDescription(editingBug.description || "");
            setStatus(editingBug.status || "OPEN");
            setPriority(editingBug.priority || "LOW");
            setAssignedTo(editingBug.assignedTo || "");
        } else {
            resetForm();
        }
    }, [editingBug]);

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setStatus("OPEN");
        setPriority("LOW");
        setAssignedTo("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            title,
            description,
            status,
            priority,
            assignedTo
        });

        resetForm();
    };

    return (
        <div className="form-container">
            <h2>{editingBug ? "Update Bug" : "Add New Bug"}</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Bug Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Bug Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="CLOSED">CLOSED</option>
                </select>

                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                </select>

                <input
                    type="text"
                    placeholder="Assigned To"
                    value={assignedTo}
                    onChange={(e) => setAssignedTo(e.target.value)}
                    required
                />

                <button type="submit">
                    {editingBug ? "Update Bug" : "Add Bug"}
                </button>

                {editingBug && (
                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>
                )}

            </form>
        </div>
    );
}

export default BugForm;
function BugRow({ bug, onEdit, onDelete }) {

    return (
        <tr>
            <td>{bug.id}</td>

            <td>{bug.title}</td>

            <td>{bug.description}</td>

            <td>
                <span className={`status ${bug.status?.toLowerCase()}`}>
                    {bug.status}
                </span>
            </td>

            <td>
                <span className={`priority ${bug.priority?.toLowerCase()}`}>
                    {bug.priority}
                </span>
            </td>

            <td>{bug.assignedTo}</td>

            <td>
                <button
                    className="edit-btn"
                    onClick={() => onEdit(bug)}
                >
                    Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() => onDelete(bug.id)}
                >
                    Delete
                </button>
            </td>
        </tr>
    );
}

export default BugRow;
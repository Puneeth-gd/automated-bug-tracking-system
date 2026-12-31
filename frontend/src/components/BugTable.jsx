import BugRow from "./BugRow";

function BugTable({ bugs, onEdit, onDelete }) {

    return (
        <div className="table-container">
            <h2>All Bugs</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Priority</th>
                        <th>Assigned To</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {bugs.length === 0 ? (
                        <tr>
                            <td colSpan="7">
                                No bugs found.
                            </td>
                        </tr>
                    ) : (
                        bugs.map((bug) => (
                            <BugRow
                                key={bug.id}
                                bug={bug}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default BugTable;
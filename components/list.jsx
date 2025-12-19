const List = ({ names }) => {
    return (
        <>
        <ul>
            {names.map((names, index) => (
                <li key={index}>{names.name}</li>
            ))}
        </ul>
        </>
    );
}
export default List;
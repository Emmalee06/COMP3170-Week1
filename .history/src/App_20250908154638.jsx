function App() {
    return (
        <div>
            <Excerpt />
            <Excerpt />
            <Excerpt />
            <Excerpt />
        </div>
    );
}
function Excerpt() {
    return <div>Excerpt</div>;
}
export default App;

//export App because there is literally only one component so it wont always be "export default"
//if there were multiple components then we would use "export {App, OtherComponent, AnotherComponent}"

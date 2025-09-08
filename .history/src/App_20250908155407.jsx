function App() {
    return (
        <div>
            <Excerpt title="React Awesome" body="I enjoy..." />
            <Excerpt title="html rocks!" body="I enjoy developing with React" />
            <Excerpt title="css rules them all!" body="kill yourself!" />
            <Excerpt />
        </div>
    );
}
function Excerpt(props) {
    props = {
        title: "react is awesome",
        body: "I enjoy...",
    };
    return (
        <div>
            <h1>{props.title}</h1>
            <p>{props.body}</p>
            <button>Click Me</button>
        </div>
    );
}
export default App;

//export App because there is literally only one component so it wont always be "export default"
//if there were multiple components then we would use "export {App, OtherComponent, AnotherComponent}"

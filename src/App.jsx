import Excerpt from "./Excerpt";
function App() {
    return (
        <div>
            <Excerpt title="React Awesome" body="I enjoy..." />
            <Excerpt title="html rocks!" body="I enjoy developing with React" />
            <Excerpt title="css rules them all!" body="kill yourself!" />
        </div>
    );
}

export default App;

//export App because there is literally only one component so it wont always be "export default"
//if there were multiple components then we would use "export {App, OtherComponent, AnotherComponent}"
//function excerpt is a component -> create seperate files for components

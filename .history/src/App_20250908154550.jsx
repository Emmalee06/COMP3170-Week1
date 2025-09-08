function App() {
    return (
        <div>
            <h1>React is Awesome</h1>
            <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Voluptatem voluptates, quos numquam vel non quibusdam cumque
                sint rem odit animi dicta, quaerat temporibus eum cupiditate,
                consequuntur hic ducimus consequatur est.
            </p>
            <button>Click Me</button>
        </div>
    );
}
function Excerpt() {
    return <div>Excerpt</div>;
}
export default App;

//export App because there is literally only one component so it wont always be "export default"
//if there were multiple components then we would use "export {App, OtherComponent, AnotherComponent}"

import Childc from './ChildC.jsx'
function ChildB({name}) {
    return(
        <div>
            <h1>ChildB</h1>
            <Childc name={name} />
        </div>
    )
}

export default ChildB
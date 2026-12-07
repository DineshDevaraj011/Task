import Childb from './ChildB.jsx'
function ChildA({name}){
    return(
        <div>
            <h2>child A</h2>
           <Childb name={name} />
        </div>
    )
}
export default ChildA
function ChangeName()
{

    var name="Aayush";
     console.log("Name is :",name);
    var nameChange=()=>
    {
            name="Sammer";
            console.log("Name is :",name);
    }
    return (<>
                <h3>My Name is :{name}</h3>

                <button onClick={nameChange}>Click Here</button>
                <h3>Change Name is :{name}</h3>
    
            </>)
}
export default ChangeName;
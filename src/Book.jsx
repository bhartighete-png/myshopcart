function Book()
{
    var price=300;
    var name="ABC";
    var student={rollno:100,name:"Danish",course:"Java"};
    var snames=["Rahul","Aayush","Sameer","Raj"];

    return (<div className="myclass">
    {/* <h2>Book Info</h2>
    <h3>Name : {name}</h3>
    <h3>Price :{price} </h3> */}
    <h3>Student Info</h3>
    <h4>Rollno :{student.rollno}</h4>
    <h4>Name :{student.name}</h4>
    <h4>Course :{student.course}</h4>
    <h4>Students Names</h4>
    <h5>{snames[0]}</h5>
    <h5>{snames[1]}</h5>
    <h5>{snames[2]}</h5>
    {/* <h3>Hello,I am from Book Function</h3> */}
    </div>)
}
 export default Book;
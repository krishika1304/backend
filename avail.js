function showcourse(){
    fetch("http://localhost:8080/courses")
    .then((response)=>response.json())
    .then((courses)=>{
        const datatable=document.getElementById("coursetable")

        courses.forEach(course=> {
            var row=`<tr>
            <td>${course.courseid}</td>
            <td>${course.name}</td>
            <td>${course.duration}</td>
            <td>${course.trainer}</td>
            </tr>`

            datatable.innerHTML+=row;
        });
    })
}
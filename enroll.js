function showenroll(){
    fetch("http://localhost:8080/courses/registered")
    .then((res)=>res.json())
    .then((enroll)=>{
        const datatable=document.getElementById("tablebody")

        enroll.forEach(data=>{
            var row=`<tr>
        <td>${data.name}</td>
        <td>${data.emailid}</td>
        <td>${data.cname}</td>
        </tr>`

        datatable.innerHTML+=row;

        })
    })
}
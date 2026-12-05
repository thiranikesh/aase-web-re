const saveCustomer = () => {
    const customerName = document.getElementById("name").value;
    const customerAddress = document.getElementById("address").value;
    const customerSalary = document.getElementById("salary").value;

     fetch('http://localhost:8080/api/v1/customers',{

        method:'POST',
        body:JSON.stringify({
            name:customerName,
            address:customerAddress,
            salary:customerSalary 
        }),
  headers: {
    'Content-type': 'application/json; charset=UTF-8',
  },
})
  .then(response => response.json())
  .then(json => console.log(json))
}
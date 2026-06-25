function validateForm()
{
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name=="" || email=="")
    {
        alert("Name and Email are required!");
        return false;
    }

    alert("Form Submitted Successfully");
    return true;
}
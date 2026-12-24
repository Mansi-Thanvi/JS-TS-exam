<h1>Flyer Registration</h1>
Name: <input type="text" name="" id="name">
<br><br>
Email: <input type="email" name="" id="email">
<br><br>
Password: <input type="password" name="" id="pass">
<br><br>
<button id="b1" type="submit">Submit</button>

<script>
    const b1 = document.getElementById("b1")
    
    b1.addEventListener('click',()=>{
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const pass = document.getElementById("pass").value

    const nameReg = /^[A-Za-z]+$/;
    const emailReg = /^[^@\s]+@[^\s@]+.[^\s@]+$/;
    const passReg = /^(?=.*[A-Z])(?=.*[\d])(?=.*[$#@!])[A-Za-z\d$#@!]{8,15}$/;

        if(!nameReg.test(name)){
            alert("Enter valid name.")
        }
        else if(!emailReg.test(email)){
            alert("Enter valid email.")
        }
        else if(!passReg.test(pass)){
            alert("Enter valid password.")
        }
        else{
            alert("Very good. Form submitted.")
        }
        const user = {
            name, email
        }
        localStorage.setItem("data", JSON.stringify(user))
    })
</script>
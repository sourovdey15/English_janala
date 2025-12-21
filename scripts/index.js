console.log("Hello World");
// Checking Username And Code 

function checkingUserNCode() {
    const userName = document.getElementById('userName').value;
    const loginCode = document.getElementById('loginCode').value;

    if (!userName ) {
        alert('Please Enter User Name')
    }
    else if(loginCode === '1234' ) {
        localStorage.setItem('userName', userName);
        alert('done')
    }
    else{
        alert('Enter a Valid Code')
    }
}

 const nameOf = localStorage.getItem('ami');
 console.log(nameOf);


function loginFunctionality(browser, username, password){
    console.log(`Launch the ${browser} browser`);
    console.log("Launch the "+browser+" browsers");
    console.log("Enter the URL of the application : https://example.com");
    console.log(`Enter the username ${username}`);
    console.log(`Enter the password ${password}`);
    console.log("Click on login button");
    console.log("Verify the login functionality");
}


function verifLogoAfterLogin(){
    console.log("Verify the logo after login");
    console.log(`After Login the login no is ${getLoginNumber()}`);
    console.log("Verify the title after login");
}


loginFunctionality("Chrome", "john_doe", "password123");
console.log("--------------------------------------------------");
loginFunctionality("Firefox", "jane_smith", "securepass");
verifLogoAfterLogin();


// function with return type
function getLoginNumber(){
    let loginNumber = 12345; // local variable 
    return loginNumber;
}



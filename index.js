function signup(userName){
    users = ["Ram", "Anand", "Venu"];
    if(useState.includes(userName)){
        return "User Already Registered, Please Login";
    }else{
        users.push(userName);
        return "Signup Successfull, Please Login";
    }
}

function login(userName, password){
    let users = ["Ram", "Anand", "Venu"];
    let correctPassword = "Emp@123;"
    if(users.includes(userName)){
        if(password === correctPassword){
            return "Login Successfull...";
        }else{
            return "Wrong Password...";
        }
    }else{
        return "User Not Found, Please Signup";
    }
}
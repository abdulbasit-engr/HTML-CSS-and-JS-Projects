class User {
    constructor(username, password, email){
        this.username = username
        this.password = password
        this.email = email

    }
}

const user = new User('AbdulBasit', '654526','ab@basit.com')
console.log(user.username,);

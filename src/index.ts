interface UserWallet {
        coins?: number;
        credits?: number;
    }

interface User {
    name: string,
    createdAt: Date;
    wallet?: UserWallet
}

interface User{
    talk(): void
}

function createUser(name: string): User{
    return {name, createdAt: new Date(),
        talk() {
            console.log("Eu sou", name);
        },
    }
}

function updateWallet(user: User, wallet: UserWallet) {
    user.wallet = {...user.wallet, ...wallet}
}

const lucas = createUser("Lucas");
lucas.talk()
updateWallet(lucas, { coins: 20 })

interface Admin extends User{
    ban(user: User): void;
    kick(user: User): void;
}

function promoteUser(user: User): Admin{
    return {
        ...user,
        ban(userBan) {
            console.log(userBan, "foi banido por ", this.name)
        },
        kick(userKick) {
            console.log(userKick, "foi expulso por ", this.name)
        },
    }
}

const adminLucas = promoteUser(lucas);

function adminAction(admin: Admin){

}

adminAction(adminLucas)
class User {
    id: number;
    title: string;
    hobby: string;

    constructor(id: number, title: string, hobby: string[] = []){
        this.id = id;
        this.title = title;
        this.hobby = hobby;
    }
    setTitle(title: string): void {
        this.title = title;
    }
    addHobby(hobby: string): void {
        this.hobby.push(hobby);
    }
    removeHobby(hobby: string): void {
        this.hobby = this.hobby.filter((item) => item !== hobby);
    }
    log(): void {
        console.log(
            `id: ${this.id}, title: ${this.title}, hobby: ${this.hobby.join(",")}`
        );
    }
}
class UsersRepository {
    private users: User[] = [];
    getAllUsers(): User[] {
        return this.users;
    }
    findUserById(id: number): User | undefined {
        return this.users.find((user) => user.id ===id)
    }
    getEvenUsers(): User[] {
        return this.users.filter((user) => user.id % 2 === 0)
    }
    createUser(id: number, title: string): User {
        const user = new User(id, title);
        this.users.push(user);
        return user;
    }
    logAllUsers(): void {
        this.users.forEach((user) => user.log ());

    }
}
const repository = new UsersRepository();
const artem = repository.createUser(1, "Артем");
const kirill = repository.createUser(2, "Кирилл");

artem.addHobby("hobby");
artem.addHobby("hobby2");
artem.removeHobby("hobby");
kirill.setTitle("Kirill");

repository.logAllUsers();
console.log("Четные:", repository.getEvenUsers());
console.log("Поиск по айди:", repository.findUserById(1));
console.log("Всего", repository.getAllUsers().length);

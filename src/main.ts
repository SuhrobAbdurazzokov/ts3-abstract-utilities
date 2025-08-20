

// 1 - masala


// abstract class Trasport {
//     abstract move(): void;
// }

// class Car extends Trasport {
//     move(): string {
//         return "Car is moving on road";
//     }
// }

// class Bike extends Trasport {
//     move(): string {
//         return "Bike is moving fast";
//     }
// }

// class Plane extends Trasport {
//     move(): string {
//         return "Plane is flying";
//     }
// }

// const car = new Car();
// const bike = new Bike();
// const plane = new Plane();

// console.log(car.move());
// console.log(bike.move());
// console.log(plane.move());









// 2 - masala

// abstract class Shape {
//     abstract area(): number;
// }

// class Circle extends Shape {
//     radius: number;
//     constructor(radius: number) {
//         super();
//         this.radius = radius;
//     }

//     area(): number {
//         return Math.PI * this.radius * this.radius;
//     }
// }

// class Rectangle extends Shape {
//     a: number;
//     b: number;
//     constructor(a: number, b: number) {
//         super();
//         this.a = a;
//         this.b = b;
//     }

//     area(): number {
//         return this.a * this.b;
//     }
// }

// class Triangle extends Shape {
//     a: number;
//     b: number;
//     c: number;
//     constructor(a: number, b: number, c: number) {
//         super();
//         this.a = a;
//         this.b = b;
//         this.c = c;
//     }

//     area(): number {
//         const p = (this.a + this.b + this.c) / 2;
//         return Math.sqrt(p * (p - this.a) * (p - this.b) * (p - this.c));
//     }
// }

// const shapes: Shape[] = [
//     new Circle(5),
//     new Rectangle(2, 3),
//     new Triangle(7, 8, 9),
// ];

// for (const shape of shapes) {
//     console.log("Yuza:", shape.area());
// }








// 3 - masala

// abstract class Animal {
//     abstract makeSound(): string;
// }

// class Dog extends Animal {
//     constructor(private sound: string) {
//         super();
//     }

//     makeSound(): string {
//         return `Dog: ${this.sound}`;
//     }
// }

// class Cat extends Animal {
//     constructor(private sound: string) {
//         super();
//     }

//     makeSound(): string {
//         return `Cat: ${this.sound}`;
//     }
// }

// class Cow extends Animal {
//     constructor(private sound: string) {
//         super();
//     }

//     makeSound(): string {
//         return `Cow: ${this.sound}`;
//     }
// }

// const animals: Animal[] = [new Dog("woof"), new Cat("meow"), new Cow("moo")];

// for (const animal of animals) {
//     console.log(animal.makeSound());
// }

// Utily Types 1 - masala

// interface User {
//     name: string;
//     email?: string;
//     password?: string;
//     age?: number;
// }

// const user: Required<User> = {
//     name: "Eshmat",
//     email: "eshmat@gmail.com",
//     password: "eshmat123!",
//     age: 15
// }







// 2 - masala

// interface User {
//     name: string;
//     email?: string;
//     password?: string;
//     age?: number;
// }

// let user: User = {
//     name: "Suhrob",
//     email: "suhrob@gmail.com",
//     age: 15,
// };

// function updatesProfile(update: Partial<User>): void {
//     user = { ...user, ...update };
// }

// updatesProfile({ name: "Eshmat" });
// updatesProfile({ email: "eshmat@gmail.com" });
// console.log(user);






// 3 - masala

// interface User {
//     name: string;
//     email?: string;
//     password?: string;
//     age?: number;
// }

// const pickUser: Pick<User, "name" | "email"> = {
//     name: "Eshmat",
//     email: "eshmat@gmail.com",
// };

//

// interface User {
//     name: string;
//     email?: string;
//     password?: string;
//     age?: number;
// }

// function getUserInfo(user: Omit<User, "password">): object {
//     return {
//         user,
//     };
// }

// console.log(
//     getUserInfo({
//         name: "eshmat",
//         email: "eshmat@gmail.com",
//         age: 15,
//     })
// );








// 4 - masala

// type Status = "pending" | "success" | "faield";

// let status1: Exclude<Status, "pending"> = "success";
// const status2: Exclude<Status, "pending"> = "faield";

// type Status = "pending" | "success" | "faield";
// type Status2 = "pendgdfing" | "dfs" | "faield";

// const status3: Extract<Status, Status2> = "faield";







// 5 - masala

// type Role = "admin" | "editor" | "viewer";

// const user: Record<Role, string[]> = {
//     admin: ["create", "delete", "edit", "view"],
//     editor: ["edit", "view"],
//     viewer: ["view"],
// };

// console.log(user.admin);
// console.log(user.editor);
// console.log(user.viewer);

// NonNullable 1

// type MaybeString = string | null | undefined;

// const user: NonNullable<MaybeString> = "nimadir";

// ReturnType & Patameters

// function calculate(a: number, b: number) {
//     return a + b;
// }

// type CalType = ReturnType<typeof calculate>;

// type ParamertsType = Parameters<typeof calculate>;

// const calType: CalType = 10;
// console.log(typeof calType);

// console.log(calculate(10, 20));

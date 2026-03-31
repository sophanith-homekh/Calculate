
// const Motor = {
//     type: ['Beat', 'Pcx', 'ADV', 'Suzuki'],
//     model: [2022, 2023, 2024, 2025, 2026],

//     budget: Number(prompt('Enter Your Budget:')),
//     Work: String(prompt('Enter Your Work: ')),

//     calculate() {
//         if (this.Work == 'Manager' && this.budget == 2000) {
//             let dis = 20;
//             let Discount = dis * this.budget / 100;
//             let Total_price = this.budget - Discount;

//             document.write(
//                 'He is a ' + this.Work +
//                 ' and his budget is: ' + this.budget +
//                 '. So he can buy ' + this.type[0] +
//                 ' model ' + this.model[2] +
//                 '. Total price after discount is: ' + Total_price + '$'
//             );
//         } else {
//             document.write('Wrong input!!');
//         }
//     }
// }

// Motor.calculate();

// //Array constructer
// let person = new Array('mango','Banana','cocanut');

// console.log(person)


// let matrix = [
//     [1,2,3],
//     [4,5,6],
//     [7,8,9],
// ]
// //array[x]first one of array and it is Columns​ array [y] second one of array and it is row array

// console.log(matrix[1][1]);

// let arr = [1,2,3,4,5];

// arr = arr.toString()

// console.log(typeof(arr))
// console.log(arr)



// console.log(arr)


// let fruit = [
//     {car : ['BMW','Yamaha']}, 
// ]
// console.log(fruit[0])

let x = {
    Grade: ['A', 'B', 'C', 'D', 'E'],
    reward: ['Laptop', 'Motor', 'Tablet', 'iPad', 'iPhone'],

    calculate_score() {
        let s1 = Number(prompt('Enter Math Score: '));
        let s2 = Number(prompt('Enter Biology Score: '));
        let s3 = Number(prompt('Enter Your Physical Score: '));
        let s4 = Number(prompt('Enter Your English Score: '));
        let Sname = String(prompt('Enter Your Name: '));

        let result = s1 + s2 + s3 + s4;
        let output = `<h2>All Scores for ${Sname}</h2>
                <h3>==============================</h3>
                Math: ${s1}<br>
                Biology: ${s2}<br>
                Physical: ${s3}<br>
                English: ${s4}<br>
                Total Score : ${result} <br><br><br>`;

        if (result === 400) {
            document.write(`${output}
                ${Sname} got ${this.Grade[0]}<br>
                Reward: ${this.reward[0]}
            `);
        } else {
            document.write('You Are Failed');
        }

        return result; // so console.log shows something
    }
};

console.log(x.calculate_score());
// const personName = 'kartik';
// let age = 25;
// console.log(`My name is ${personName} and I am ${age} years old.`);


const name = 'kartik';
let rev = '';
for(let i= name.length - 1; i >= 0; i--){
    rev += name[i]
}
console.log(`The reverse of the name ${name} is ${rev}.`);

const browsers = ['Chrome', 'Firefox', 'Safari', 'Edge', 'Opera'];
browsers.forEach(browser => {
    console.log(browser);
});
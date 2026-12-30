const numbs = [5, 12, 8, 20, 3, 6363636336, 53535353,];

console.log(numbs.map(x => x * 2));
console.log(numbs.map(x => x - 2));
console.log(numbs.filter(x => x > 10));
console.log(numbs.reduce((acc, curr) => acc + curr , 0))
console.log(Math.max(...numbs))
console.log(numbs.includes(30))

const doubled = [];
for(let i = 1 ; i < numbs.length; i++ ){
  doubled.push(numbs[i] * 2)
}
console.log(doubled)

const big = [];
for (let i = 0 ; i <= numbs.length ; i++){
  if(numbs[i] > 10){
  big.push(numbs[i])
  }
}
console.log(big)


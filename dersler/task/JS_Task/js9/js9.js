    //const arr = [1,2,3,4,5,6,7,8,9,10]
const arr2= ["mesud", "sadig", "revan"]
const cap = document.getElementById('cap')

// console.log(arr)
// console.log(arr2)

// arr.push(11)
// console.log(arr)

// arr2.pop()
// console.log(arr2)

// arr2.unshift('sederek')
// console.log(arr2)

// arr2.shift()
// console.log(arr2)

// for (let i = 0; i < arr2.length; i++) {
//     console.log(i + ':' + arr2[i])
// }

for (let i = 0; i < arr2.length; i++) {
    cap.innerHTML += arr2[i] + "<br>"
}
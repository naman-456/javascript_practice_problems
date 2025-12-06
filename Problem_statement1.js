// Problem Statement : Write a program to find most frequent element in given array

const arr = [1,1,3,2,3,3,3,7,8,7,6,3,3,12,3,3,3,3,3,7,7,12,10]

const calcArr = arr.reduce((acc, num) => {
     if(acc.length == 0){
        acc.push({
             value: num,
             count: 1
        })
     }else{
        const index = acc.findIndex(item => item.value == num)
        if(index != -1){
             acc[index].count += 1
        }else{
            acc.push({
                value: num,
                count : 1
            })
        }
     }
     return acc
}, [])

console.log(calcArr)
let maxCountValObj = calcArr[0]
for(let i = 1; i < calcArr.length; i++){
     if(calcArr[i].count > maxCountValObj.count){
            maxCountValObj = calcArr[i]
     }
}

console.log(`Most frequement element in arr ${arr} is : ${maxCountValObj.value}`)




function reverse(){
    ch=prompt("donne une chaine")
    chReversed=""

    for (let index = 0; index < ch.length; index++) {
        chReversed = ch[index]+chReversed
        
    }
     alert(chReversed)
}
function length(){
    ch=prompt("donne une chaine")    
    text=ch.length
    alert(text)
}
function capital(){
    ch=prompt("donner une chaine")
    l=ch.charAt(1).toUpperCase(1)+ch.slice(1)
    alert(l)
}
function array(){
    table=[1,2,3,4,5]
    min=table[0]
    max=table[0]
    for (let index = 0; index < table.length; index++) {
       if(table[index]<min){
        min=table[index]
       }
       if(table[index]>max){
        max=table[index]
       }
       alert(min)
       alert(max)
        
    }
    
 


}
function sum(){
    numbers = [1,2,3,4,5]
    sum=0
    for (let index = 0; i < numbers.length; index++) {
        sum += numbers[i];
        
    }
}
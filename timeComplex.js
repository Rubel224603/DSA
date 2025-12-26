function timeComplex(n){
    let count = 0;
    for (let i= 1; i<=n;i++){
      console.log("n=:",i);

      for (let j=1; j<=n;j++){
        count = count +1;
           console.log("count=:",count);


      }
    }
    console.log("n=:",n);
   console.log("count=:",count);

}
 
timeComplex(3);
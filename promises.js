// const promiseOne = new Promise((resolve, reject) => {

//     setTimeout(()=>{
//       console.log('first Async funtion executed');
//             resolve()
//     },1000)

// });
//     promiseOne.then(()=>{
//       console.log('then function also executed');

//     })

// new Promise((resolve, reject) => {
//   setTimeout(() => {
//     console.log("Async function 2 completed");
//     resolve();
//   }, 1000);
// }).then(() => {
//   console.log("Again promise consumed");
// });

//         const promiseThree = new Promise((resolve, reject) => {
//             setTimeout(()=>{
//                 resolve({username:'bassi', email:'bassi@gmail.com'})
//             },1000)
//         });

//         promiseThree.then(function(user){
//           console.log(user.email);
          
//         })


          // const promiseFour = new Promise(function(resolve, reject){
        //         setTimeout(()=>{
        //           let error = true
        //           if (!error) {
        //             resolve({username:'Wardan', passowrd:'999'})
        //           }else{
        //             reject('ERROR: Something went wrong')
        //           }
        //         },1000)
        // })

        //   promiseFour.then((user)=>{
        //               return user.username
        //   }).then((username)=>{
        //     console.log(username);
            

        //   }).catch((error)=>{
        //     console.log(error);
            
        //   }).finally(()=> console.log('The promise is either resolve or rejected'))




          //   const promiseFive = new Promise((resolve, reject)=>{
          //         setTimeout(()=>{
          //         let error = false
          //         if (!error) {
          //           resolve({username:'javaScript', passowrd:'999'})
          //         }else{
          //           reject('ERROR: javaScript went wrong')
          //         }
          //       },1000)

          //   })
           

          //   async function consumedPromiseFive() {
          //     try {
          //        const response = await promiseFive
          //      console.log(response);
          //     } catch (error) {
          //       console.log(error);
                
          //     }
          //   }
          //    consumedPromiseFive()
              
              // async function getAllUsers() {
              //  try {
              //    const response = await fetch('https://github.com/public-apis/public-apis.git')
              //   const data = response.json()
              //   console.log();
                
              //  } catch (error) {
              //     console.log(error);
                                  
              //  }
               
              // } 

              // getAllUsers()

          
          
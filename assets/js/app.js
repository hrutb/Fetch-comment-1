let comment_url='https://jsonplaceholder.typicode.com/comments';



const spinner = document.getElementById('spinner');
const addComment = document.getElementById('addComment');
const updateComment = document.getElementById('updateComment');


const nameControl= document.getElementById('name');
const bodyControl= document.getElementById('body');
const emailControl= document.getElementById('email');

const commentContainer= document.getElementById('commentContainer');
const commentForm= document.getElementById('commentForm');


function tooltip(){ 
      $(function () {
        $('[data-toggle="tooltip"]').tooltip()
        })    
}



function  snackbar(msg,icon){ 
        swal.fire({ 
              title:msg,
              icon:icon ,
              timer:3000
        })
}





function fetchComment(){ 
      fetch(comment_url,{ 
              method:'GET',
              headers:{ 
                 'content-type':'application/json',
                  Auth:"Get token from"
                }     
        })
        .then((res)=>{ 
              if(res.ok){ 
                    return res.json();    
              }else{
                throw new Error(res);
              }
        })
        .then(data=>{ 
              createCard(data);
        
        })
        .catch((err)=>{ 
              snackbar(err,'error');
        })
        .finally(()=>{ 
               spinner.classList.add('d-none');
        })
}

fetchComment();


function createCard(arr){
      let res = " "; 
      
      arr.forEach((ele)=>{ 
           res += `<div class="col-md-4 mb-4 mt-5" id=${ele.id}>
                <div class="card h-100">
                  <div class="card-header">
                    <h4>Comment</h4>
                </div>
                
                <div class="card-body">
                   
                      <figure>
                           <img src="./assets/image/user.png" alt="">
                        
                         <figcaption>
                            <h4>${ele.name}</h4>    
                            <h5>${ele.email}</h5>
                            <p>${ele.body}</p>
                        </figcaption>

                    </figure>
                  
                </div>
                 
                  <div class="card-footer d-flex justify-content-between ">
                         <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-warning">Remove</button>

                  </div>
               </div>
             </div>`
      });

     commentContainer.innerHTML= res ;  
}





function  onSubmit(eve){
    
            spinner.classList.remove('d-none');
               eve.preventDefault();
               
         let newObj= { 
               name:nameControl.value ,
               email:emailControl.value ,
               body:bodyControl.value ,
               
         }    
         
         
       fetch(comment_url,{ 
           method:'POST',
           body:JSON.stringify(newObj),
           headers:{ 
             'content-type':'application/json',
             Auth:'Get token from'
           }
       })  

       .then((res)=>{ 
            if(res.ok){ 
                 return res.json();
            }else{ 
                  throw new Error(res); 
            }
       })
       .then((data)=>{ 
              createSingleCard(data);
           snackbar("added successfully",'success');
        })
       .catch((err)=>{ 
               snackbar(err,'error');
       })
       .finally(()=>{ 
            spinner.classList.add('d-none');
         
       })
}



function  createSingleCard(newObj){  
        let div= document.createElement('div');
         div.className = `col-md-4 mb-4 mt-5`;
         div.id= newObj.id; 
         div.innerHTML= `<div class="card h-100">
                  <div class="card-header">
                    <h4>Comment</h4>
                </div>
                
                <div class="card-body">
                   
                      <figure>
                           <img src="./assets/image/user.png" alt="">
                        
                         <figcaption>
                            <h4>${newObj.name}</h4>    
                            <h5>${newObj.email}</h5>
                            <p>${newObj.body}</p>
                        </figcaption>

                    </figure>
                  
                </div>
                 
                  <div class="card-footer d-flex justify-content-between ">
                         <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-warning">Remove</button>

                  </div>
               </div>`  ;
       commentContainer.prepend(div);             
}



function onRemove(ele){ 
       let removeId = ele.closest('.col-md-4').id;
       let removeUrl =`${comment_url}/${removeId}`;

  
     Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
        }).then((result) => {
        if (result.isConfirmed){ 
             
            fetch(removeUrl,{ 
                 method:'DELETE',
                 headers:{ 
                      'content-type':'application/json',
                      Auth:'Get token from'
                 } 
            })
            .then((res)=>{ 
                  if(res.ok){ 
                        return res.json();
                  }else{ 
                       throw new Error("")
                  }
            })
            .then(()=>{ 
                 document.getElementById(removeId).remove();
                  snackbar('deleted successfully...', 'success');
              })
            .catch((err)=>{  
              snackbar(err,'error')
            })
            .finally(()=>{ 
              spinner.classList.add('d-none');
             })
           }
       });
  
}


function onEdit(ele){ 
     spinner.classList.remove('d-none');
       let editId = ele.closest('.col-md-4').id;
        localStorage.setItem('editId',editId);
       let editUrl =`${comment_url}/${editId}`;
   
       fetch(editUrl,{ 
           method:"GET", 
           header:{ 
             "content-type":'application/json',
             Auth:'Get token froms'
           }
       })
       .then((res)=>{ 
          
         if(res.ok){ 
             return res.json(); 
          
         }else{ 
              throw new Error(res);   
         }
          

       })
       .then((editObj)=>{ 
            nameControl.value = editObj.name;
            emailControl.value = editObj.email;
            bodyControl.value = editObj.body;
             
            addComment.classList.add('d-none');
            updateComment.classList.remove('d-none');
             
            window.scrollTo({top:0,behavior:'smooth'});

       })
       .catch((err)=>{ 
         snackbar(err,'error');
       })
       .finally(()=>{ 
           spinner.classList.add('d-none');
       })
}


function onUpdate(){ 
      spinner.classList.remove('d-none');
      let updateId=localStorage.getItem('editId');
      let updateUrl =`${comment_url}/${updateId}`;

      let updateObj ={ 
               name:nameControl.value ,
               email:emailControl.value ,
               body:bodyControl.value ,
               
      }

     fetch(updateUrl,{ 
         method:'PATCH',
         body:JSON.stringify(updateObj),
         headers:{ 
              'content-type':"application/json",
              Auth:'Get token from'
         }

     })
     .then((res)=>{  
         if(res.ok){ 
               return res.json();
         }else{ 
             throw new Error(res);
         } 

     })
     .then((updateObj)=>{ 
            let div= document.getElementById(updateId);
                div.innerHTML= `<div class="card h-100">
                  <div class="card-header">
                    <h4>Comment</h4>
                </div>
                
                <div class="card-body">
                   
                      <figure>
                           <img src="./assets/image/user.png" alt="">
                        
                         <figcaption>
                            <h4>${updateObj.name}</h4>    
                            <h5>${updateObj.email}</h5>
                            <h4>Comment</h4>
                            <p>${updateObj.body}</p>
                        </figcaption>

                    </figure>
                  
                </div>
                 
                  <div class="card-footer d-flex justify-content-between ">
                         <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                         <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-warning">Remove</button>

                  </div>
               </div>`

            addComment.classList.remove('d-none');
            updateComment.classList.add('d-none');
             
            div.scrollIntoView({block:'center',behavior:"smooth"});
            commentForm.reset();
            snackbar('updated successfully...', 'success');
     })
     .catch((err)=>{
         snackbar(err,'error');
     })

       .finally(()=>{ 
           spinner.classList.add('d-none');
       })


}

commentForm.addEventListener('submit', onSubmit);
updateComment.addEventListener('click', onUpdate);

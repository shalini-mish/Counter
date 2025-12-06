function UserInfo(){
    const user = {
        name :"Shalini",
        age : 23,
        email : "shalini@planystech.com"
    };

    return(
        <div>
         
           <h1>User Information</h1>
        <p><strong>Name:{ user.name}</strong></p> 
                <p><strong>age: {user.age}</strong></p> 
        <p><strong>email: {user.email}</strong></p> 

        </div>
        
    );
}
export default UserInfo;
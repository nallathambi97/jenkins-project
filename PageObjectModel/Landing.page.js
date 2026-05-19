

 class landinpage{
     /** @param {import('@playwright/test').Page} page */
constructor(page){
    
    this.page=page;
     
    this.signUplink=page.getByRole("link",{name:"User Signup"});


}


}
export default landinpage
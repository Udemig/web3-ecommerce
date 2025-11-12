// * TWO WAYS TO GET ID FROM URL

// const link = window.location.href
// const id = link.split('=')[1]

// * SECOND WAY (MORE MODERN)

// create a new URLSearchParams value by using my window's URL.
const params = new URLSearchParams(window.location.search);

// This URLSearchParams is not directly readable, so we have to use the .get() function in it and pass the name of the parameter that we want to get.

// In this case, we pass 'id' because in our URL we hold the id of the product we want to update as 'id'
const id = params.get('id');





//^ When the page first loads we want to get the info of the object that we are going to update
document.addEventListener('DOMContentLoaded', async ()=>{

    try{
        // * first send the request and store the response in the response variable
        const response = await fetch(`http://localhost:3000/products/${id}`)

        // * then convert the json response into JS by using the json() function

        const data = await response.json();

        // the function we use to fill the forms with the product data
        fillForm(data);

    }catch(err){
        alert('ERROR');
        console.error(err)
    }
})




// * We fill the form with original product data before user enters anything

const fillForm = (data) => {

    const titleInput = document.querySelector('#titleInput');
    const priceInput = document.querySelector('#priceInput');
    const categoryInput = document.querySelector('#categoryInput');

    titleInput.value = data.title;
    priceInput.value = data.price;
    categoryInput.value = data.category
}





// ^ After user enters the appropriate data, they can submit it and only then we send our PATCH request

const form = document.querySelector('form');

form.addEventListener('submit', async (e)=>{

    // prevent the page from reloading
    e.preventDefault();

    // TODO the same process in the create.js, so we will not repeat the comment lines
    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());

    // after we get the plain JavaScript data, we want to convert it into JSON so that we will be able to send it using a fetch request

    const jsonData = JSON.stringify(data);

    // * finally it's time for the PATCH request

    try{
        const response = await fetch(`http://localhost:3000/products/${id}`,
            {
                method: 'PATCH',
                headers: {
                    // we define again, what type of file we want to send to the server
                    "Content-Type":"application/json"
                },
                body: jsonData
            }
        )

        // after we update the product, we want to go back to the mainpage

        // window.location.href = '/' => this one allows the user to go back with back arrow

        window.location.replace('/') // => this one doesn't allow the user to go back to this page with arrow key, but they can go back to the pages even further back
    }
    catch(err){
        alert('ERROR')
        console.error(err)
    }

})
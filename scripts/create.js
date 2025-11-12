const form = document.querySelector('form');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    // * We could get our values one by one by using QuerySelector on all of our inputs

    //^ But an easier way is getting the form itself and using the FormData class.

    // This code converts our HTML element "form" into a "FormData" type of value
    const formData = new FormData(form);

    //! But this thing itself is not a plain JavaScript object and thus, it is UNREADABLE. So we want to convert it into a normal Object by using the Object class.

    // the code below says
    // 1) Create an object from the entires(inputs) that i give you
    // 2) And I give you the entries(inputs) of my FormData above.
    const data = Object.fromEntries(formData.entries())

    // TODO data.id = Date.now(); => you could add an "id" property to the object to define its ID yourself, but JSON server, handles it itself anyways.

    // & The common language between frontend and backend is JSON, so we have to convert our object into JSON format before sending.
    const jsonObject = JSON.stringify(data);

    // * At last, we have our JavaScript object. So the only thing left is to upload this object to our db.json by using an API request.

    try {
        const response = await fetch('http://localhost:3000/products',
            {
                // this request is to upload something to the server, so it's POST
                method: "POST",
                headers: {
                    "Content-Type": 'application/json' // Tells the server that we are sending a data that is in a JSON format
                },
                body: jsonObject
            }
        )

        // * To return the user to the mainpage (or whatever page you want to go back to)
        window.location.href = "/" // it could also be "/create.html" or "/profile.html"
    }
    catch (err) {
        alert('An error has occurred during uploading the product.')
        console.error("AN ERROR HAS OCCURRED:", err)
    }



})
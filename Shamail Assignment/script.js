let container = document.getElementById("container");

fetch("https://api.islamicdesk.com/api/seerathon/corpus/shamail")

    .then((res) => res.json())

    .then((data) => {

        console.log("Data from API =>", data);

        console.log("Shamail =>", data?.data?.items);

        container.innerHTML = "";

        data?.data?.items.forEach((shamail) => {

            let card = `
                <div class="card">

                    <h2>${shamail.ur.title}</h2>

                    <p>${shamail.ur.hadeesTarjama}</p>

                </div>
            `;

            container.innerHTML += card;
        });

    })

    .catch((error) => {

        console.log("Error =>", error);

        container.innerHTML = "<h3>Data could not be loaded.</h3>";

    });

console.log("Checking synchronous");
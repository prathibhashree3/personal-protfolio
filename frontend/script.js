// Load Projects from Backend

fetch("http://localhost:5000/projects")
    .then(response => response.json())
    .then(projects => {

        const container = document.getElementById("projectContainer");

        projects.forEach(project => {

            container.innerHTML += `
                <div class="project-card">

                    <h3>${project.title}</h3>

                    <p><strong>Technology:</strong> ${project.technology}</p>

                    <button>View Project</button>

                </div>
            `;

        });

    })
    .catch(error => {
        console.log(error);
    });


// View Projects Button

const viewProjectBtn = document.querySelector(".btn");

viewProjectBtn.addEventListener("click", function () {

    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });

});


// Download Resume Button



// Contact Form

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector("textarea").value;

    fetch("http://localhost:5000/contact", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            email: email,
            message: message
        })

    })
    .then(response => response.json())
    .then(data => {

        alert(data.message);

        form.reset();

    })
    .catch(error => {

        console.log(error);

    });

});
let links = document.querySelectorAll(".nav-link");

links.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        let targetId = link.getAttribute("data-target");

        let section = document.getElementById(targetId);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});
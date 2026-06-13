async function loadUsers() {

    try {

        const response = await fetch("/api/users");

        const users = await response.json();

        const userList =
            document.getElementById("userList");

        userList.innerHTML = "";

        users.forEach(user => {

            const li =
                document.createElement("li");

            li.textContent = user.name;

            userList.appendChild(li);

        });

    } catch (error) {

        console.log(error);

        alert("Error loading users");

    }
}
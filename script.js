const btn = document.getElementById("searchBtn");

btn.addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    if (!username) return;

    fetch(`https://api.github.com/users/${username}`)
        .then(res => {
            if (!res.ok) throw new Error("User not found");
            return res.json();
        })
        .then(data => {
            document.getElementById("userCard").classList.remove("hidden");

            document.getElementById("avatar").src = data.avatar_url;
            document.getElementById("profileUrl").href = data.html_url;
            document.getElementById("profileUrl").textContent = data.html_url;

            document.getElementById("blog").href = data.blog || "#";
            document.getElementById("blog").textContent = data.blog || "No blog";

            document.getElementById("location").textContent = data.location || "No data";
            document.getElementById("email").textContent = data.email || "No Email";
            document.getElementById("followers").textContent = data.followers;
            document.getElementById("following").textContent = data.following;
            document.getElementById("name").textContent = data.name || "No name";
            document.getElementById("login").textContent = data.login;
        })
        .catch(err => {
            alert("User not found");
            document.getElementById("userCard").classList.add("hidden");
        });
});

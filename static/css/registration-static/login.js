function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

document.getElementById('login-form').addEventListener('submit', async function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        // Step 1 — get token
        const response = await fetch("http://127.0.0.1:8000/auth/token/login/", {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "X-CSRFToken": getCookie('csrftoken')
            },
            body: JSON.stringify({ username, password })
        });

        let data;
        try {
            data = await response.json();
        } catch {
            data = { error: "Server did not return JSON" };
        }

        if (response.ok) {
            const token = data.auth_token;

            // store token
            localStorage.setItem("authToken", token);
            document.cookie = `authToken=${token}; path=/; SameSite=Lax`;

            // Step 2 — fetch user details to get is_staff
            try {
                const userRes = await fetch("http://127.0.0.1:8000/auth/users/me/", {
                    method: "GET",
                    headers: {
                        "Authorization": `Token ${token}`,
                        "Content-Type": "application/json"
                    }
                });

                const userData = await userRes.json();
                console.log("User data:", userData);
                console.log("is_staff:", userData.is_staff);

                localStorage.setItem("isStaff", String(userData.is_staff));

            } catch (userError) {
                console.error("Failed to fetch user details:", userError);
                localStorage.setItem("isStaff", "false");
            }

            showMessage("Login successful!", "green");
            setTimeout(() => {
                window.location.href = "/home/";
            }, 2000);

        } else {
        if (response.status === 400) {
            showMessage("Invalid email or password.", "red");
        } else if (response.status === 403) {
            showMessage("Your account has been disabled. Please contact support.", "red");
        } else {
            showMessage("Something went wrong. Please try again.", "red");
        }
    }

    } catch (error) {
        showMessage("Network error: " + error.message, "red");
    }
});

function showMessage(msg, color) {
    const messageDiv = document.getElementById('message');
    messageDiv.style.display = "block";
    messageDiv.style.color = color;
    messageDiv.textContent = msg;
}
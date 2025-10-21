const API_URL = 'http://localhost:8000';

// Get all users
async function getUsers() {
    try {
        const response = await fetch(`${API_URL}/users`);
        const users = await response.json();

        const userList = document.getElementById('userList');

        if (users.message === 'no data found') {
            userList.innerHTML = '<p>No users found.</p>';
            return;
        }

        userList.innerHTML = users.map(user => `
            <div class="user-card">
                <div class="user-info">
                    <strong>ID:</strong> ${user.id}<br>
                    <strong>Name:</strong> ${user.name}<br>
                    <strong>Email:</strong> ${user.email}
                </div>
                <div class="user-actions">
                    <button class="btn-edit" onclick="openEditModal(${user.id}, '${user.name}', '${user.email}')">
                        Edit
                    </button>
                    <button class="btn-delete" onclick="deleteUser(${user.id})">
                        Delete
                    </button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error fetching users:', error);
        document.getElementById('userList').innerHTML =
            '<p style="color: red;">Error loading users</p>';
    }
}

// Add new user
document.getElementById('userForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

    try {
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email })
        });

        const result = await response.json();

        if (response.ok) {
            alert('User created successfully!');
            document.getElementById('userForm').reset();
            await getUsers();
        } else {
            alert(`Error: ${result.message}`);
        }
    } catch (error) {
        console.error('Error creating user:', error);
        alert('Error creating user');
    }
});

// Open edit modal
function openEditModal(id, name, email) {
    document.getElementById('editId').value = id;
    document.getElementById('editName').value = name;
    document.getElementById('editEmail').value = email;
    document.getElementById('editModal').style.display = 'block';
}

// Close modal
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('editModal').style.display = 'none';
});

window.addEventListener('click', (e) => {
    const modal = document.getElementById('editModal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Update user
document.getElementById('editForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('editId').value;
    const name = document.getElementById('editName').value;
    const email = document.getElementById('editEmail').value;

    try {
        const response = await fetch(`${API_URL}/user/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email })
        });

        const result = await response.json();

        if (response.ok) {
            alert('User updated successfully!');
            document.getElementById('editModal').style.display = 'none';
            await getUsers();
        } else {
            alert(`Error: ${result.message}`);
        }
    } catch (error) {
        console.error('Error updating user:', error);
        alert('Error updating user');
    }
});

// Delete user (placeholder - implement in backend)
async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/user/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            alert('User deleted successfully!');
            await getUsers();
        } else {
            alert('Error deleting user');
        }
    } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
    }
}

// Load users on page load
getUsers().then(r => {});

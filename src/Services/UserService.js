export const fetchData = async () => {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    // Store full user data for profile navigation
    // Map API users into table-friendly data while keeping full data
    const mappedUsers = data.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        city: user.address?.city || "",
        // Store full user data for profile page
        fullData: {
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone,
            website: user.website,
            company: {
                name: user.company?.name || "",
            },
        },
    }
    ))
    return mappedUsers;
};

export const DeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
        return;
    }
    // Try to delete via API (optional for mock API)
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
            method: "DELETE",
        });
        if (response.ok) {
            alert("User deleted successfully");
        }
    } catch (apiError) {
        // Ignore API errors for mock API
        console.log("API delete failed (expected for mock API):", apiError);
    }
};

export const UpdateUser = async (editingUserId, formData) => {
    // If editing, update the user in the list
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${editingUserId}`, {
            method: "PUT",
            body: JSON.stringify({
                id: editingUserId,
                name: formData.name,
                username: formData.username,
                email: formData.email,
                phone: formData.phone,
                website: formData.website,
                address: {
                    city: formData.city,
                },
                company: {
                    name: formData.companyName,
                },
            }),
            headers: {
                "Content-type": "application/json; charset=UTF-8",
            },
        });
        if (!response.ok) {
            throw new Error("Failed to update user");
        }
        const updatedUserJson = await response.json();
        const updatedUser = {
            id: editingUserId,
            name: formData.name,
            email: formData.email,
            city: formData.city || "",
            fullData: {
                id: updatedUserJson.id,
                name: formData.name,
                username: formData.username || "",
                email: formData.email,
                phone: formData.phone || "",
                website: formData.website || "",
                company: {
                    name: formData.companyName || "",
                },
            },
        };
        return updatedUser;
    }
    catch (err) {
        throw new Error("Failed to update user. Please try again.");
    }
};

export const AddUser = async (formData) => {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users",
            {
                method: "POST",
                body: JSON.stringify({
                    name: formData.name,
                    username: formData.username,
                    email: formData.email,
                    phone: formData.phone,
                    website: formData.website,
                    address: {
                        city: formData.city,
                    },
                    company: {
                        name: formData.companyName,
                    },
                }),
                headers: {
                    "Content-type": "application/json; charset=UTF-8",
                },
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add user");
        }
        const json = await response.json();

        // Create a new user object matching our data structure
        const newUser = {
          id: json.id, // Use returned ID or generate one
          name: formData.name,
          email: formData.email,
          city: formData.city || "",
          // Store full user data for profile page
          fullData: {
            id: json.id,
            name: formData.name,
            username: formData.username || "",
            email: formData.email,
            phone: formData.phone || "",
            website: formData.website || "",
            company: {
              name: formData.companyName || "",
            },
          },
        };
        return newUser;
    }
    catch (err) {
        throw new Error("Failed to add user. Please try again.");
    }
};
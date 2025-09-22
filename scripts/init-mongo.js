// Switch to the application database
const appDb = db.getSiblingDB("my-feathers-app");

// Create collections
appDb.createCollection("users");
appDb.createCollection("messages");

// Insert some seed data
appDb.users.insertMany([
    { name: "Alice", email: "alice@example.com" },
    { name: "Bob", email: "bob@example.com" }
]);

appDb.messages.insertMany([
    { text: "Hello from Alice", user: "Alice" },
    { text: "Hi from Bob", user: "Bob" }
]);

// Create dedicated application user with readWrite role
appDb.createUser({
    user: "feathers",
    pwd: "secret123",
    roles: [
        { role: "readWrite", db: "my-feathers-app" }
    ]
});

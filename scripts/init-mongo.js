db = db.getSiblingDB("my-feathers-app");

db.createCollection("users");

db.users.insertMany([
    { name: "Alice", email: "alice@example.com" },
    { name: "Bob", email: "bob@example.com" }
]);

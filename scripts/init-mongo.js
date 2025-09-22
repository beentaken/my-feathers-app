// Initialize database and create application user
db.getSiblingDB('my-feathers-app');

db.createUser({
  user: 'appuser',
  pwd: 'appuser_secure_password',
  roles: [
    {
      role: 'readWrite',
      db: 'my-feathers-app'
    }
  ]
});

// Create initial collections or data if needed
db.createCollection('users');
db.createCollection('services');

print('MongoDB initialization completed successfully!');
const prisma = require('./database');

async function listActiveUsers() {
  const users = await prisma.user.findMany({
    where: { isActive: true },
    include: { posts: true },
  });

  return users.map((user) => ({
    ...user,
    fullName: `${user.firstName} ${user.lastName}`,
  }));
}

async function findUserById(id) {
  const user = await prisma.user.findUnique({
    where: { id },
    include: { posts: true },
  });

  if (!user) return null;

  return {
    ...user,
    fullName: `${user.firstName} ${user.lastName}`,
  };
}

async function createUser({ firstName, lastName, email }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { conflict: true };

  const user = await prisma.user.create({
    data: { firstName, lastName, email, isActive: true },
  });

  return { user };
}

async function deactivateUser(id) {
  const user = await prisma.user.update({
    where: { id },
    data: { isActive: false },
  });

  return user;
}

module.exports = {
  listActiveUsers,
  findUserById,
  createUser,
  deactivateUser,
};
